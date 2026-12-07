import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express, { type NextFunction, type Request, type Response } from 'express';
import { EXAM_PRESETS, type ExamPresetId } from './src/data/questions.ts';
import {
  getTeacherQuestionsForPreset,
  gradeExamSubmission,
  REMEDIAL_X_NUMBERS,
  REMEDIAL_XI_NUMBERS,
  toPublicQuestion,
} from './server/questionBank.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

const ENV_TEACHER_PASSCODE = (process.env.TEACHER_PASSCODE ?? '').trim();
const SESSION_SECRET =
  (process.env.SESSION_SECRET ?? '').trim() || crypto.randomBytes(32).toString('hex');

interface ClaimedAuth {
  salt: string;
  hash: Buffer;
}

let claimedAuth: ClaimedAuth | null = null;

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

const loginAttempts = new Map<string, RateLimitEntry>();
const RATE_LIMIT_MAX = 10;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;

function getClientIp(req: Request): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.trim()) {
    return forwarded.split(',')[0].trim();
  }
  return req.ip || req.socket.remoteAddress || 'unknown';
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = loginAttempts.get(ip);
  if (!entry) return false;
  if (now > entry.resetAt) {
    loginAttempts.delete(ip);
    return false;
  }
  return entry.count >= RATE_LIMIT_MAX;
}

function recordFailedAttempt(ip: string): void {
  const now = Date.now();
  if (loginAttempts.size > 500) {
    for (const [key, val] of loginAttempts.entries()) {
      if (now > val.resetAt) loginAttempts.delete(key);
    }
  }
  const existing = loginAttempts.get(ip);
  if (!existing || now > existing.resetAt) {
    loginAttempts.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
  } else {
    existing.count += 1;
  }
}

function clearFailedAttempts(ip: string): void {
  loginAttempts.delete(ip);
}

function isPasscodeConfigured(): boolean {
  return Boolean(ENV_TEACHER_PASSCODE || claimedAuth);
}

function getAuthConfigVersion(): string {
  if (ENV_TEACHER_PASSCODE) {
    return crypto
      .createHash('sha256')
      .update(`env:${ENV_TEACHER_PASSCODE}`)
      .digest('hex')
      .slice(0, 12);
  }
  if (claimedAuth) {
    return crypto
      .createHash('sha256')
      .update(`claimed:${claimedAuth.salt}`)
      .digest('hex')
      .slice(0, 12);
  }
  return 'none';
}

function verifyPasscode(candidate: string): boolean {
  if (ENV_TEACHER_PASSCODE) {
    const hashA = crypto.createHash('sha256').update(candidate, 'utf8').digest();
    const hashB = crypto.createHash('sha256').update(ENV_TEACHER_PASSCODE, 'utf8').digest();
    return crypto.timingSafeEqual(hashA, hashB);
  }
  if (claimedAuth) {
    const derived = crypto.scryptSync(candidate, claimedAuth.salt, 64);
    if (derived.length !== claimedAuth.hash.length) return false;
    return crypto.timingSafeEqual(derived, claimedAuth.hash);
  }
  return false;
}

interface TokenPayload {
  role: 'teacher';
  iat: number;
  exp: number;
  ver: string;
}

function createTeacherToken(): string {
  const now = Date.now();
  const payload: TokenPayload = {
    role: 'teacher',
    iat: now,
    exp: now + 8 * 60 * 60 * 1000,
    ver: getAuthConfigVersion(),
  };
  const payloadB64 = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sigB64 = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(payloadB64)
    .digest('base64url');
  return `${payloadB64}.${sigB64}`;
}

function verifyTeacherToken(authHeader?: string): boolean {
  if (!authHeader || typeof authHeader !== 'string') return false;
  const match = authHeader.match(/^Bearer\s+([A-Za-z0-9_-]+\.[A-Za-z0-9_-]+)$/);
  if (!match) return false;

  const [payloadB64, sigB64] = match[1].split('.');
  if (!payloadB64 || !sigB64) return false;

  const expectedSig = crypto.createHmac('sha256', SESSION_SECRET).update(payloadB64).digest();
  let providedSig: Buffer;
  try {
    providedSig = Buffer.from(sigB64, 'base64url');
  } catch {
    return false;
  }

  if (
    providedSig.length !== expectedSig.length ||
    !crypto.timingSafeEqual(providedSig, expectedSig)
  ) {
    return false;
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(payloadB64, 'base64url').toString('utf8')
    ) as Partial<TokenPayload>;
    if (parsed.role !== 'teacher') return false;
    if (typeof parsed.exp !== 'number' || parsed.exp <= Date.now()) return false;
    if (parsed.ver !== getAuthConfigVersion()) return false;
    return true;
  } catch {
    return false;
  }
}

function isValidPresetId(value: unknown): value is ExamPresetId {
  return value === 'remedial_xi_soshum' || value === 'remedial_x_ekonomi';
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '256kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  // Public: return questions without answer keys or PDF numbers
  app.get('/api/exam/questions', (req: Request, res: Response) => {
    const presetParam = req.query.preset;
    if (!isValidPresetId(presetParam)) {
      res.status(400).json({ error: 'Paket ujian tidak valid.' });
      return;
    }

    const presetMeta = EXAM_PRESETS.find((p) => p.id === presetParam);
    const questions = getTeacherQuestionsForPreset(presetParam).map(toPublicQuestion);
    res.json({
      preset: presetMeta,
      questions,
    });
  });

  // Public: grade exam submission server-side; include answer keys only when authenticated as teacher
  app.post('/api/exam/grade', (req: Request, res: Response) => {
    const body = req.body as {
      presetId?: unknown;
      orderedUids?: unknown;
      answers?: unknown;
      disqualified?: unknown;
    } | null;

    if (!body || typeof body !== 'object' || !isValidPresetId(body.presetId)) {
      res.status(400).json({ error: 'Data paket ujian tidak valid.' });
      return;
    }

    const rawAnswers = body.answers;
    if (!rawAnswers || typeof rawAnswers !== 'object' || Array.isArray(rawAnswers)) {
      res.status(400).json({ error: 'Format jawaban tidak valid.' });
      return;
    }

    const sanitizedAnswers: Record<string, string[]> = {};
    for (const [uid, val] of Object.entries(rawAnswers as Record<string, unknown>)) {
      if (typeof uid !== 'string' || uid.length > 32) continue;
      if (Array.isArray(val)) {
        sanitizedAnswers[uid] = val
          .slice(0, 10)
          .filter((item): item is string => typeof item === 'string')
          .map((item) => item.slice(0, 200));
      }
    }

    const orderedUids = Array.isArray(body.orderedUids)
      ? body.orderedUids.filter((u): u is string => typeof u === 'string').slice(0, 50)
      : undefined;

    const isTeacher = verifyTeacherToken(req.headers.authorization);

    const graded = gradeExamSubmission({
      presetId: body.presetId,
      orderedUids,
      answers: sanitizedAnswers,
      disqualified: Boolean(body.disqualified),
      includeAnswerKey: isTeacher,
    });

    res.json({
      ...graded,
      isTeacher,
    });
  });

  // Teacher auth status
  app.get('/api/teacher/status', (req: Request, res: Response) => {
    res.json({
      configured: isPasscodeConfigured(),
      envConfigured: Boolean(ENV_TEACHER_PASSCODE),
      authenticated: verifyTeacherToken(req.headers.authorization),
    });
  });

  // First-run passcode claim when TEACHER_PASSCODE env var is not yet configured
  app.post('/api/teacher/setup', (req: Request, res: Response) => {
    if (isPasscodeConfigured()) {
      res.status(403).json({
        error: 'Passcode guru sudah diatur. Silakan masuk menggunakan passcode yang berlaku.',
      });
      return;
    }

    const rawPasscode = (req.body as { passcode?: unknown } | null)?.passcode;
    if (typeof rawPasscode !== 'string') {
      res.status(400).json({ error: 'Passcode harus berupa teks.' });
      return;
    }

    const passcode = rawPasscode.trim();
    if (passcode.length < 4 || passcode.length > 64) {
      res.status(400).json({ error: 'Passcode guru harus terdiri dari 4 hingga 64 karakter.' });
      return;
    }

    const salt = crypto.randomBytes(16).toString('hex');
    const hash = crypto.scryptSync(passcode, salt, 64);
    claimedAuth = { salt, hash };

    const token = createTeacherToken();
    res.json({
      token,
      configured: true,
      envConfigured: false,
    });
  });

  // Teacher passcode login
  app.post('/api/teacher/login', (req: Request, res: Response) => {
    const ip = getClientIp(req);
    if (isRateLimited(ip)) {
      res.status(429).json({
        error: 'Terlalu banyak percobaan passcode gagal. Coba lagi dalam beberapa menit.',
      });
      return;
    }

    if (!isPasscodeConfigured()) {
      res.status(409).json({
        error: 'Passcode guru belum diatur. Silakan buat passcode guru terlebih dahulu.',
      });
      return;
    }

    const rawPasscode = (req.body as { passcode?: unknown } | null)?.passcode;
    if (typeof rawPasscode !== 'string' || !rawPasscode.trim()) {
      res.status(400).json({ error: 'Masukkan passcode guru terlebih dahulu.' });
      return;
    }

    const candidate = rawPasscode.trim();
    if (!verifyPasscode(candidate)) {
      recordFailedAttempt(ip);
      res.status(401).json({ error: 'Passcode guru salah. Periksa kembali dan coba lagi.' });
      return;
    }

    clearFailedAttempts(ip);
    const token = createTeacherToken();
    res.json({
      token,
      configured: true,
      envConfigured: Boolean(ENV_TEACHER_PASSCODE),
    });
  });

  // Protected: teacher-only question bank & answer keys
  app.get('/api/teacher/questions', (req: Request, res: Response) => {
    if (!verifyTeacherToken(req.headers.authorization)) {
      res.status(401).json({
        error: 'Sesi guru tidak valid atau sudah berakhir. Silakan masukkan passcode guru.',
      });
      return;
    }

    res.json({
      presets: {
        remedial_xi_soshum: getTeacherQuestionsForPreset('remedial_xi_soshum'),
        remedial_x_ekonomi: getTeacherQuestionsForPreset('remedial_x_ekonomi'),
      },
      remedialNumbers: {
        xi_soshum: REMEDIAL_XI_NUMBERS,
        x_ekonomi: REMEDIAL_X_NUMBERS,
      },
    });
  });

  const distDir = path.resolve(__dirname, 'dist');
  const distIndex = path.join(distDir, 'index.html');
  const isProduction =
    process.env.NODE_ENV === 'production' ||
    (process.env.npm_lifecycle_event !== 'dev' && fs.existsSync(distIndex));

  if (!isProduction) {
    let viteMiddleware: express.RequestHandler | null = null;
    const viteReady = import('vite')
      .then(({ createServer: createViteServer }) =>
        createViteServer({
          server: { middlewareMode: true },
          appType: 'spa',
        })
      )
      .then((vite) => {
        viteMiddleware = vite.middlewares;
      });

    app.use(async (req: Request, res: Response, next: NextFunction) => {
      try {
        if (!viteMiddleware) {
          await viteReady;
        }
        viteMiddleware!(req, res, next);
      } catch (err) {
        next(err);
      }
    });
  } else {
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(distIndex);
    });
  }

  app.listen(PORT, HOST, () => {
    console.log(`Server listening on http://${HOST}:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
