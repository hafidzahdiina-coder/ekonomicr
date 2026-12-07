import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express, { type NextFunction, type Request, type Response } from 'express';
import { EXAM_PRESETS, type ExamPresetId } from './src/data/questions.ts';
import {
  getTeacherQuestionsForPreset,
  gradeExamSubmission,
  toPublicQuestion,
} from './server/questionBank.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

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

  // Public: return selected exam questions without answer keys or PDF numbers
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

  // Public: grade exam submission server-side without exposing answer keys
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

    const graded = gradeExamSubmission({
      presetId: body.presetId,
      orderedUids,
      answers: sanitizedAnswers,
      disqualified: Boolean(body.disqualified),
      includeAnswerKey: false,
    });

    res.json(graded);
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
