import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Download,
  Eye,
  EyeOff,
  FileText,
  KeyRound,
  Lock,
  LogOut,
  Maximize2,
  Printer,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  Volume2,
  VolumeX,
  X,
  XCircle,
} from 'lucide-react';
import {
  EXAM_PRESETS,
  ExamPresetId,
  PublicQuestionItem,
  shuffleArray,
  TeacherQuestionItem,
} from './data/questions';
import { MathText } from './components/MathText';
import { MathGraph } from './components/MathGraph';
import { Mascot, MascotMood } from './components/Mascot';
import { ConfettiCanvas } from './components/ConfettiCanvas';
import { soundFX } from './utils/sound';
import {
  clearResultHistory,
  downloadAllStudentsHTML,
  downloadStudentResultHTML,
  formatDuration,
  loadResultHistory,
  saveResultToHistory,
  StudentQuestionDetail,
  StudentResultRecord,
} from './utils/exportResults';

type Phase = 'welcome' | 'exam' | 'result' | 'disqualified';

interface ActiveQuestion extends PublicQuestionItem {
  shuffledOptions: PublicQuestionItem['options'];
}

interface TeacherBankResponse {
  presets: {
    remedial_xi_soshum: TeacherQuestionItem[];
    remedial_x_ekonomi: TeacherQuestionItem[];
  };
  remedialNumbers: {
    xi_soshum: number[];
    x_ekonomi: number[];
  };
}

interface GradeApiResponse {
  score: number;
  earnedPoints: number;
  totalQuestions: number;
  status: 'LULUS' | 'BELUM LULUS' | 'DISKUALIFIKASI';
  details: StudentQuestionDetail[];
  isTeacher?: boolean;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E'];
const KKM = 78;
const MAX_VIOLATIONS = 3;

const TRACK_LABELS: Record<PublicQuestionItem['track'], string> = {
  xi_soshum: 'Ekonomi Kelas XI Soshum',
  x_ekonomi: 'Ekonomi Kelas X',
};

function prepareQuestions(
  base: PublicQuestionItem[],
  shouldShuffle: boolean
): ActiveQuestion[] {
  const ordered = shouldShuffle ? shuffleArray(base) : base;

  return ordered.map((q) => ({
    ...q,
    shuffledOptions:
      shouldShuffle && (q.type === 'pg' || q.type === 'pg_kompleks')
        ? shuffleArray(q.options)
        : [...q.options],
  }));
}

function formatTimer(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

async function fetchJsonWithRetry<T>(
  url: string,
  init?: RequestInit,
  attempts = 3
): Promise<T> {
  let lastError: Error | null = null;

  for (let i = 0; i < attempts; i++) {
    try {
      const res = await fetch(url, {
        cache: 'no-store',
        ...init,
      });
      const contentType = res.headers.get('content-type') ?? '';
      const isJson = contentType.includes('application/json');

      if (!res.ok) {
        let serverMessage = '';
        if (isJson) {
          try {
            const errBody = (await res.json()) as { error?: string };
            if (errBody?.error) serverMessage = errBody.error;
          } catch {
            // ignore
          }
        }
        const shouldRetry = res.status >= 500 || res.status === 404;
        const err = new Error(serverMessage || `HTTP ${res.status}`);
        if (shouldRetry && i < attempts - 1) {
          lastError = err;
          await new Promise((r) => setTimeout(r, 500 * (i + 1)));
          continue;
        }
        throw err;
      }

      if (!isJson) {
        const err = new Error('Respons server bukan JSON.');
        if (i < attempts - 1) {
          lastError = err;
          await new Promise((r) => setTimeout(r, 500 * (i + 1)));
          continue;
        }
        throw err;
      }

      return (await res.json()) as T;
    } catch (err) {
      lastError = err instanceof Error ? err : new Error('Koneksi terputus');
      if (i < attempts - 1) {
        await new Promise((r) => setTimeout(r, 500 * (i + 1)));
        continue;
      }
    }
  }

  throw lastError ?? new Error('Gagal menghubungi server.');
}

export default function App() {
  const [phase, setPhase] = useState<Phase>('welcome');
  const [studentName, setStudentName] = useState('');
  const [nameError, setNameError] = useState('');
  const [examFetchError, setExamFetchError] = useState('');
  const [isLoadingExam, setIsLoadingExam] = useState(false);
  const [isSubmittingGrade, setIsSubmittingGrade] = useState(false);
  const [gradeError, setGradeError] = useState('');

  const [selectedPreset, setSelectedPreset] = useState<ExamPresetId>('remedial_xi_soshum');
  const [questions, setQuestions] = useState<ActiveQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string[]>>({});
  const [secondsLeft, setSecondsLeft] = useState(30 * 60);
  const [violations, setViolations] = useState(0);
  const [warningReason, setWarningReason] = useState('');
  const [showWarningModal, setShowWarningModal] = useState(false);
  const [limitHint, setLimitHint] = useState('');
  const [muted, setMuted] = useState(false);
  const [attemptCount, setAttemptCount] = useState(1);
  const [resultHistory, setResultHistory] = useState<StudentResultRecord[]>(() =>
    loadResultHistory()
  );
  const [latestRecord, setLatestRecord] = useState<StudentResultRecord | null>(null);
  const [viewingRecord, setViewingRecord] = useState<StudentResultRecord | null>(null);

  // Teacher mode state (token strictly in React memory, never in localStorage/sessionStorage)
  const [teacherToken, setTeacherToken] = useState<string | null>(null);
  const [teacherConfigured, setTeacherConfigured] = useState<boolean | null>(null);
  const [teacherEnvConfigured, setTeacherEnvConfigured] = useState(false);
  const [showTeacherModal, setShowTeacherModal] = useState(false);
  const [showTeacherPanel, setShowTeacherPanel] = useState(false);
  const [teacherTab, setTeacherTab] = useState<ExamPresetId>('remedial_xi_soshum');
  const [teacherBank, setTeacherBank] = useState<TeacherBankResponse | null>(null);
  const [passcodeInput, setPasscodeInput] = useState('');
  const [confirmPasscodeInput, setConfirmPasscodeInput] = useState('');
  const [showPasscodeText, setShowPasscodeText] = useState(false);
  const [teacherAuthError, setTeacherAuthError] = useState('');
  const [isAuthenticatingTeacher, setIsAuthenticatingTeacher] = useState(false);

  const lastViolationAtRef = useRef(0);
  const graceUntilRef = useRef(0);
  const wasFullscreenRef = useRef(false);
  const submittingRef = useRef(false);

  // Latest-state refs for async grading inside timers and event callbacks
  const questionsRef = useRef<ActiveQuestion[]>(questions);
  const answersRef = useRef<Record<string, string[]>>(answers);
  const secondsLeftRef = useRef(secondsLeft);
  const selectedPresetRef = useRef<ExamPresetId>(selectedPreset);
  const studentNameRef = useRef(studentName);
  const attemptCountRef = useRef(attemptCount);
  const teacherTokenRef = useRef<string | null>(teacherToken);
  const violationsRef = useRef(violations);
  const preloadedQuestionsRef = useRef<Partial<Record<ExamPresetId, PublicQuestionItem[]>>>({});

  questionsRef.current = questions;
  answersRef.current = answers;
  secondsLeftRef.current = secondsLeft;
  selectedPresetRef.current = selectedPreset;
  studentNameRef.current = studentName;
  attemptCountRef.current = attemptCount;
  teacherTokenRef.current = teacherToken;
  violationsRef.current = violations;

  useEffect(() => {
    let cancelled = false;
    const warmPreset = async (presetId: ExamPresetId) => {
      try {
        const data = await fetchJsonWithRetry<{ questions: PublicQuestionItem[] }>(
          `/api/exam/questions?preset=${encodeURIComponent(presetId)}`,
          undefined,
          3
        );
        if (!cancelled && Array.isArray(data.questions) && data.questions.length > 0) {
          preloadedQuestionsRef.current[presetId] = data.questions;
        }
      } catch {
        // Silent background warmup; startNewExam will handle errors visibly if still unreachable
      }
    };
    void warmPreset('remedial_xi_soshum');
    void warmPreset('remedial_x_ekonomi');
    return () => {
      cancelled = true;
    };
  }, []);

  const activePresetObj = useMemo(
    () => EXAM_PRESETS.find((p) => p.id === selectedPreset) ?? EXAM_PRESETS[0],
    [selectedPreset]
  );

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    soundFX.muted = next;
  };

  const enterFullscreen = useCallback(async () => {
    graceUntilRef.current = Date.now() + 900;
    try {
      if (document.documentElement.requestFullscreen && !document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
        wasFullscreenRef.current = true;
      }
    } catch {
      // Fallback safely when embedded iframe restricts fullscreen
    }
  }, []);

  const exitFullscreen = useCallback(() => {
    try {
      if (document.fullscreenElement && document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
    } catch {
      // ignore
    }
    wasFullscreenRef.current = false;
  }, []);

  const fetchTeacherQuestions = useCallback(async (token: string): Promise<boolean> => {
    try {
      const res = await fetch('/api/teacher/questions', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) {
        if (res.status === 401) {
          setTeacherToken(null);
          setTeacherBank(null);
          setShowTeacherPanel(false);
        }
        return false;
      }
      const data = (await res.json()) as TeacherBankResponse;
      setTeacherBank(data);
      return true;
    } catch {
      return false;
    }
  }, []);

  const openTeacherModal = useCallback(async () => {
    soundFX.playPop();
    if (teacherToken) {
      if (!teacherBank) {
        const ok = await fetchTeacherQuestions(teacherToken);
        if (!ok) {
          setShowTeacherModal(true);
          return;
        }
      }
      setShowTeacherPanel((prev) => !prev);
      return;
    }

    setTeacherAuthError('');
    setPasscodeInput('');
    setConfirmPasscodeInput('');
    setShowPasscodeText(false);
    setShowTeacherModal(true);

    try {
      const res = await fetch('/api/teacher/status');
      if (res.ok) {
        const data = (await res.json()) as {
          configured: boolean;
          envConfigured: boolean;
        };
        setTeacherConfigured(data.configured);
        setTeacherEnvConfigured(data.envConfigured);
      } else {
        setTeacherConfigured(true);
      }
    } catch {
      setTeacherConfigured(true);
    }
  }, [teacherToken, teacherBank, fetchTeacherQuestions]);

  const handleTeacherSetupSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const code = passcodeInput.trim();
    if (code.length < 4 || code.length > 64) {
      setTeacherAuthError('Passcode guru minimal 4 karakter dan maksimal 64 karakter.');
      return;
    }
    if (code !== confirmPasscodeInput.trim()) {
      setTeacherAuthError('Konfirmasi passcode tidak cocok. Coba ketik ulang ya.');
      return;
    }

    setIsAuthenticatingTeacher(true);
    setTeacherAuthError('');
    try {
      const res = await fetch('/api/teacher/setup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode: code }),
      });
      const data = (await res.json()) as { token?: string; error?: string };
      if (!res.ok || !data.token) {
        setTeacherAuthError(data.error ?? 'Gagal mengatur passcode guru.');
        if (res.status === 403) {
          setTeacherConfigured(true);
        }
        return;
      }

      setTeacherToken(data.token);
      setTeacherConfigured(true);
      await fetchTeacherQuestions(data.token);
      setShowTeacherModal(false);
      setShowTeacherPanel(true);
      setPasscodeInput('');
      setConfirmPasscodeInput('');
      soundFX.playTing();
    } catch {
      setTeacherAuthError('Tidak dapat menghubungi server. Coba beberapa saat lagi.');
    } finally {
      setIsAuthenticatingTeacher(false);
    }
  };

  const handleTeacherLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const code = passcodeInput.trim();
    if (!code) {
      setTeacherAuthError('Masukkan passcode guru terlebih dahulu.');
      return;
    }

    setIsAuthenticatingTeacher(true);
    setTeacherAuthError('');
    try {
      const res = await fetch('/api/teacher/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode: code }),
      });
      const data = (await res.json()) as { token?: string; error?: string };
      if (!res.ok || !data.token) {
        setTeacherAuthError(data.error ?? 'Passcode guru salah.');
        if (res.status === 409) {
          setTeacherConfigured(false);
        }
        return;
      }

      setTeacherToken(data.token);
      await fetchTeacherQuestions(data.token);
      setShowTeacherModal(false);
      setShowTeacherPanel(true);
      setPasscodeInput('');
      soundFX.playTing();
    } catch {
      setTeacherAuthError('Tidak dapat menghubungi server. Coba beberapa saat lagi.');
    } finally {
      setIsAuthenticatingTeacher(false);
    }
  };

  const handleLockTeacherMode = () => {
    soundFX.playPop();
    setTeacherToken(null);
    setTeacherBank(null);
    setShowTeacherPanel(false);
  };

  const submitExamToServer = useCallback(
    async (isDisqualified: boolean, finalViolationCount?: number) => {
      if (submittingRef.current) return;
      submittingRef.current = true;
      setIsSubmittingGrade(true);
      setGradeError('');
      exitFullscreen();
      setShowWarningModal(false);

      const presetMeta =
        EXAM_PRESETS.find((p) => p.id === selectedPresetRef.current) ?? EXAM_PRESETS[0];
      const totalSeconds = presetMeta.durationMinutes * 60;
      const usedSec = Math.max(0, totalSeconds - secondsLeftRef.current);
      const currentQuestions = questionsRef.current;

      try {
        const headers: Record<string, string> = {
          'Content-Type': 'application/json',
        };
        if (teacherTokenRef.current) {
          headers.Authorization = `Bearer ${teacherTokenRef.current}`;
        }

        const graded = await fetchJsonWithRetry<GradeApiResponse>(
          '/api/exam/grade',
          {
            method: 'POST',
            headers,
            body: JSON.stringify({
              presetId: selectedPresetRef.current,
              orderedUids: currentQuestions.map((q) => q.uid),
              answers: answersRef.current,
              disqualified: isDisqualified,
            }),
          },
          3
        );
        const now = new Date();
        const dateStr = new Intl.DateTimeFormat('id-ID', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        }).format(now);

        const rec: StudentResultRecord = {
          id: `${now.getTime()}-${Math.random().toString(36).slice(2, 7)}`,
          timestampIso: now.toISOString(),
          dateFormatted: dateStr,
          studentName: studentNameRef.current.trim(),
          presetTitle: presetMeta.title,
          score: graded.score,
          earnedPoints: graded.earnedPoints,
          totalQuestions: graded.totalQuestions,
          status: graded.status,
          violations: finalViolationCount ?? violationsRef.current,
          attemptCount: attemptCountRef.current,
          durationUsedSec: usedSec,
          details: graded.details,
        };

        setLatestRecord(rec);
        setResultHistory(saveResultToHistory(rec));

        if (isDisqualified) {
          soundFX.playSadTrombone();
          setPhase('disqualified');
        } else {
          if (graded.score >= KKM) {
            soundFX.playVictoryFanfare();
          } else {
            soundFX.playSadTrombone();
          }
          setPhase('result');
        }
      } catch {
        submittingRef.current = false;
        setGradeError('Koneksi ke server terganggu saat mengirim jawaban. Klik coba kirim lagi.');
      } finally {
        setIsSubmittingGrade(false);
      }
    },
    [exitFullscreen]
  );

  const finishExam = useCallback(() => {
    void submitExamToServer(false);
  }, [submitExamToServer]);

  // Countdown timer
  useEffect(() => {
    if (phase !== 'exam') return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(id);
          void submitExamToServer(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [phase, submitExamToServer]);

  // Anti-cheat listeners
  const triggerViolation = useCallback(
    (reason: string) => {
      if (phase !== 'exam' || submittingRef.current) return;
      const now = Date.now();
      if (now < graceUntilRef.current) return;
      if (now - lastViolationAtRef.current < 1300) return;

      lastViolationAtRef.current = now;
      setViolations((prev) => {
        const next = prev + 1;
        if (next > MAX_VIOLATIONS) {
          void submitExamToServer(true, next);
        } else {
          soundFX.playSiren();
          setWarningReason(reason);
          setShowWarningModal(true);
        }
        return next;
      });
    },
    [phase, submitExamToServer]
  );

  useEffect(() => {
    if (phase !== 'exam') return;

    const onVisibility = () => {
      if (document.hidden) {
        triggerViolation('Ketahuan pindah tab atau sembunyi di aplikasi lain!');
      }
    };

    const onBlur = () => {
      triggerViolation('Layar ujian kehilangan fokus — jangan lirik catatan ya!');
    };

    const onFullscreenChange = () => {
      if (document.fullscreenElement) {
        wasFullscreenRef.current = true;
      } else if (wasFullscreenRef.current) {
        triggerViolation('Kamu keluar dari mode Layar Penuh (Fullscreen)!');
      }
    };

    const onContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      triggerViolation('Klik kanan dilarang keras selama ujian berlangsung!');
    };

    const onKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      const isForbiddenCombo =
        e.key === 'F12' ||
        ((e.ctrlKey || e.metaKey) && ['c', 'v', 'x', 'u', 's', 'p'].includes(key)) ||
        ((e.ctrlKey || e.metaKey) && e.shiftKey && ['i', 'j', 'c'].includes(key));

      if (isForbiddenCombo) {
        e.preventDefault();
        triggerViolation(
          `Tombol terlarang (${e.key.toUpperCase()}) terdeteksi oleh Radar Anti-Nyontek!`
        );
      }
    };

    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('blur', onBlur);
    document.addEventListener('fullscreenchange', onFullscreenChange);
    document.addEventListener('contextmenu', onContextMenu);
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('blur', onBlur);
      document.removeEventListener('fullscreenchange', onFullscreenChange);
      document.removeEventListener('contextmenu', onContextMenu);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [phase, triggerViolation]);

  const startNewExam = async (shuffleOnStart: boolean) => {
    const trimmed = studentName.trim();
    if (!trimmed) {
      setNameError('Isi nama lengkapmu dulu ya biar sertifikatnya gak kosong melompong!');
      return;
    }
    setNameError('');
    setExamFetchError('');
    setGradeError('');
    setIsLoadingExam(true);

    try {
      let baseQuestions: PublicQuestionItem[] = [];
      try {
        const data = await fetchJsonWithRetry<{ questions: PublicQuestionItem[] }>(
          `/api/exam/questions?preset=${encodeURIComponent(selectedPreset)}`,
          undefined,
          3
        );
        baseQuestions = Array.isArray(data.questions) ? data.questions : [];
        if (baseQuestions.length > 0) {
          preloadedQuestionsRef.current[selectedPreset] = baseQuestions;
        }
      } catch (err) {
        const cached = preloadedQuestionsRef.current[selectedPreset];
        if (cached && cached.length > 0) {
          baseQuestions = cached;
        } else {
          throw err;
        }
      }

      const prepared = prepareQuestions(baseQuestions, shuffleOnStart);
      if (prepared.length === 0) {
        throw new Error('Paket soal kosong.');
      }

      setQuestions(prepared);
      setCurrentIndex(0);
      setAnswers({});
      setViolations(0);
      setShowWarningModal(false);
      setShowTeacherPanel(false);
      setViewingRecord(null);
      setLimitHint('');
      setSecondsLeft(activePresetObj.durationMinutes * 60);
      wasFullscreenRef.current = false;
      submittingRef.current = false;
      setLatestRecord(null);
      soundFX.playPop();
      await enterFullscreen();
      setPhase('exam');
    } catch (err) {
      const reason = err instanceof Error && err.message ? ` (${err.message})` : '';
      setExamFetchError(
        `Gagal mengambil soal dari server${reason}. Pastikan koneksi stabil dan coba lagi.`
      );
    } finally {
      setIsLoadingExam(false);
    }
  };

  const handleRetryShuffled = async () => {
    setAttemptCount((c) => c + 1);
    await startNewExam(true);
  };

  const handleSelectOption = (q: ActiveQuestion, optionId: string) => {
    setLimitHint('');
    soundFX.playTing();
    setAnswers((prev) => {
      const current = prev[q.uid] ?? [];
      if (q.type === 'pg_kompleks') {
        if (current.includes(optionId)) {
          return { ...prev, [q.uid]: current.filter((x) => x !== optionId) };
        }
        if (current.length >= q.selectCount) {
          setLimitHint(
            `Eits, soal ini cukup pilih ${q.selectCount} jawaban aja! Hapus salah satu dulu kalau mau ganti.`
          );
          return prev;
        }
        return { ...prev, [q.uid]: [...current, optionId] };
      }
      return { ...prev, [q.uid]: [optionId] };
    });
  };

  const handleShortAnswerChange = (q: ActiveQuestion, value: string) => {
    setLimitHint('');
    setAnswers((prev) => {
      if (!value) {
        const next = { ...prev };
        delete next[q.uid];
        return next;
      }
      return { ...prev, [q.uid]: [value] };
    });
  };

  const currentQuestion = questions[currentIndex];
  const answeredCount = useMemo(
    () =>
      questions.filter((q) => {
        const ans = answers[q.uid] ?? [];
        if (q.type === 'isian_singkat') {
          return (ans[0] ?? '').trim().length > 0;
        }
        return ans.length > 0;
      }).length,
    [questions, answers]
  );

  const formattedDate = useMemo(() => {
    return new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(new Date());
  }, []);

  const examMascotMood: MascotMood = showWarningModal
    ? 'panic'
    : answeredCount === questions.length
    ? 'excited'
    : 'happy';

  const examMascotCaption = showWarningModal
    ? 'Lho kok keluar?! Balik ke layar penuh sekarang!'
    : currentQuestion?.type === 'pg_kompleks'
    ? `Awas jebakan! Pilih tepat ${currentQuestion.selectCount} jawaban benar ya!`
    : currentQuestion?.type === 'isian_singkat'
    ? 'Isian singkat: tulis satu kata huruf kecil atau angka yang tepat ya!'
    : answeredCount === questions.length
    ? 'Mantap jiwa! Semua soal udah keisi, tinggal cek ulang & kumpulkan!'
    : 'Baca tabel & wacana dengan teliti ya, pasti bisa!';

  const teacherQuestionsList = useMemo(() => {
    if (!teacherBank) return [];
    return teacherBank.presets[teacherTab] ?? [];
  }, [teacherBank, teacherTab]);

  return (
    <div className="min-h-screen bg-[#FFFDF7] text-slate-800 flex flex-col">
      {/* Top Bar */}
      <header className="no-print sticky top-0 z-30 bg-white/90 backdrop-blur border-b-2 border-amber-200 px-4 sm:px-6 py-3">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="text-2xl select-none" aria-hidden="true">📊</span>
            <span className="font-display font-bold text-lg sm:text-xl text-slate-900 whitespace-nowrap truncate">
              Ujian &amp; Remedial Ekonomi
            </span>
          </div>

          {phase === 'exam' ? (
            <div className="flex items-center gap-3 sm:gap-5 shrink-0">
              <div
                className={`flex items-center gap-1.5 font-mono-num font-semibold text-sm sm:text-base px-3 py-1.5 rounded-xl border-2 ${
                  secondsLeft <= 180
                    ? 'bg-rose-100 border-rose-300 text-rose-700'
                    : 'bg-sky-100 border-sky-300 text-sky-800'
                }`}
              >
                <Clock className="w-4 h-4" />
                <span>{formatTimer(secondsLeft)}</span>
              </div>

              <div className="hidden sm:flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-xl bg-amber-100 border-2 border-amber-300 text-amber-900 font-mono-num">
                <ShieldAlert className="w-4 h-4 text-amber-700" />
                <span>Pelanggaran: {violations}/{MAX_VIOLATIONS}</span>
              </div>

              <button
                type="button"
                onClick={toggleMute}
                className="bouncy-btn p-2 rounded-xl bg-pink-100 border-2 border-pink-200 text-pink-700 cursor-pointer"
                aria-label={muted ? 'Nyalakan suara' : 'Matikan suara'}
                title={muted ? 'Nyalakan suara' : 'Matikan suara'}
              >
                {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2.5 shrink-0">
              {phase === 'welcome' && (
                <button
                  type="button"
                  onClick={() => void openTeacherModal()}
                  className={`bouncy-btn px-3.5 py-2 rounded-xl border-2 font-display font-bold text-xs sm:text-sm inline-flex items-center gap-1.5 cursor-pointer ${
                    teacherToken
                      ? 'bg-emerald-100 border-emerald-300 text-emerald-900 hover:bg-emerald-200'
                      : 'bg-amber-100 border-amber-300 text-amber-950 hover:bg-amber-200'
                  }`}
                >
                  {teacherToken ? (
                    <>
                      <ShieldCheck className="w-4 h-4 text-emerald-700" />
                      <span>{showTeacherPanel ? 'Tutup Panel Guru' : 'Panel Guru (KJ)'}</span>
                    </>
                  ) : (
                    <>
                      <Lock className="w-4 h-4 text-amber-800" />
                      <span>Mode Guru</span>
                    </>
                  )}
                </button>
              )}

              <button
                type="button"
                onClick={toggleMute}
                className="bouncy-btn p-2 rounded-xl bg-pink-100 border-2 border-pink-200 text-pink-700 cursor-pointer"
                aria-label={muted ? 'Nyalakan suara' : 'Matikan suara'}
                title={muted ? 'Nyalakan suara' : 'Matikan suara'}
              >
                {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-4 sm:px-6 py-6 sm:py-8">
        <div className="max-w-5xl mx-auto">
          {/* ==================== PHASE 1: WELCOME ==================== */}
          {phase === 'welcome' && (
            <div className="animate-pop space-y-8">
              <div className="bg-gradient-to-br from-amber-50 via-sky-50 to-pink-50 border-3 border-amber-200 rounded-3xl p-6 sm:p-8 shadow-sm">
                <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-6 items-center">
                  <div className="space-y-3">
                    <div className="text-xs sm:text-sm font-bold text-sky-700">
                      PSAS &amp; Remedial Ekonomi · Kelas X · Kelas XI Soshum
                    </div>
                    <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">
                      Ayo Taklukkan Ujian Ekonomi Tanpa Ngantuk!
                    </h1>
                    <p className="text-slate-600 text-sm sm:text-base max-w-2xl leading-relaxed">
                      Siap menguasai ketenagakerjaan, pendapatan nasional, kesenjangan, kelangkaan,
                      keseimbangan pasar, dan literasi keuangan? Target KKM-nya{' '}
                      <strong className="text-emerald-700">78</strong> ya! Kucing Mochi bakal nemenin
                      kamu sampai dapat sertifikat kelulusan resmi.
                    </p>
                  </div>
                  <div className="flex justify-center">
                    <Mascot
                      mood="excited"
                      size="lg"
                      caption="Jangan coba-coba lirik tab sebelah, aku awasin lho! 👀"
                    />
                  </div>
                </div>
              </div>

              {/* Teacher-Only Question Bank & Answer Key Panel (Rendered ONLY after passcode auth) */}
              {teacherToken && teacherBank && showTeacherPanel && (
                <section
                  aria-label="Panel Khusus Guru"
                  className="bg-white border-3 border-emerald-300 rounded-3xl p-5 sm:p-7 space-y-5 shadow-sm"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b-2 border-emerald-100 pb-4">
                    <div>
                      <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 mb-1">
                        <ShieldCheck className="w-4 h-4" />
                        <span>AKSES KHUSUS GURU TERVERIFIKASI</span>
                      </div>
                      <h2 className="font-display font-bold text-xl sm:text-2xl text-slate-900 flex items-center gap-2">
                        <BookOpen className="w-5 h-5 text-emerald-600" />
                        <span>Daftar Soal Pilihan &amp; Kunci Jawaban (KJ)</span>
                      </h2>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Hanya terlihat selama Mode Guru aktif. Token sesi hanya tersimpan sementara di memori tab ini.
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setShowTeacherPanel(false)}
                        className="bouncy-btn px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-700 font-bold text-xs cursor-pointer"
                      >
                        Sembunyikan Panel
                      </button>
                      <button
                        type="button"
                        onClick={handleLockTeacherMode}
                        className="bouncy-btn px-3.5 py-2 rounded-xl bg-rose-100 hover:bg-rose-200 border border-rose-300 text-rose-800 font-bold text-xs inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        <span>Kunci &amp; Keluar Mode Guru</span>
                      </button>
                    </div>
                  </div>

                  {/* Class tabs inside Teacher Panel */}
                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        soundFX.playPop();
                        setTeacherTab('remedial_xi_soshum');
                      }}
                      className={`bouncy-btn px-4 py-2.5 rounded-2xl border-2 font-display font-bold text-sm cursor-pointer ${
                        teacherTab === 'remedial_xi_soshum'
                          ? 'bg-amber-200 border-amber-400 text-slate-900'
                          : 'bg-slate-50 border-slate-200 text-slate-600 hover:border-slate-300'
                      }`}
                    >
                      XI Soshum ({teacherBank.presets.remedial_xi_soshum.length} Soal)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        soundFX.playPop();
                        setTeacherTab('remedial_x_ekonomi');
                      }}
                      className={`bouncy-btn px-4 py-2.5 rounded-2xl border-2 font-display font-bold text-sm cursor-pointer ${
                        teacherTab === 'remedial_x_ekonomi'
                          ? 'bg-sky-200 border-sky-400 text-slate-900'
                          : 'bg-slate-50 border-slate-200 text-slate-600 hover:border-slate-300'
                      }`}
                    >
                      Kelas X Ekonomi ({teacherBank.presets.remedial_x_ekonomi.length} Soal)
                    </button>
                  </div>

                  <div className="bg-emerald-50 border border-emerald-200 rounded-2xl px-4 py-3 text-xs sm:text-sm text-emerald-950">
                    <strong>Nomor Soal PDF Terpilih:</strong>{' '}
                    No.{' '}
                    {(teacherTab === 'remedial_xi_soshum'
                      ? teacherBank.remedialNumbers.xi_soshum
                      : teacherBank.remedialNumbers.x_ekonomi
                    ).join(', ')}
                  </div>

                  <div className="space-y-3 max-h-[540px] overflow-y-auto pr-1">
                    {teacherQuestionsList.map((q, idx) => {
                      const keyDisplay =
                        q.type === 'isian_singkat'
                          ? q.correctOptionIds[0]
                          : q.correctOptionIds
                              .map((id) => {
                                const text = q.options.find((o) => o.id === id)?.text ?? id;
                                return q.type === 'benar_salah' ? text : `${id}. ${text}`;
                              })
                              .join(' | ');

                      return (
                        <div
                          key={q.uid}
                          className="p-4 rounded-2xl bg-slate-50 border-2 border-slate-200 space-y-2"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
                            <span className="text-sky-700">
                              Urutan #{idx + 1} · PDF #{q.pdfNumber} · {q.topic}
                            </span>
                            <span className="text-slate-500 uppercase">
                              {q.type === 'pg'
                                ? 'PG'
                                : q.type === 'pg_kompleks'
                                ? `PG Kompleks (${q.selectCount})`
                                : q.type === 'benar_salah'
                                ? 'Benar / Salah'
                                : 'Isian Singkat'}
                            </span>
                          </div>

                          {q.stimulus?.title && (
                            <div className="text-xs font-bold text-slate-600 bg-white border border-slate-200 rounded-xl px-3 py-2">
                              Wacana/Stimulus: {q.stimulus.title}
                            </div>
                          )}

                          <div className="text-sm font-semibold text-slate-900 whitespace-pre-line">
                            <MathText text={q.prompt} />
                          </div>

                          {q.options.length > 0 && (
                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs">
                              {q.options.map((opt) => {
                                const isCorrect = q.correctOptionIds.includes(opt.id);
                                return (
                                  <li
                                    key={opt.id}
                                    className={`px-3 py-1.5 rounded-xl border ${
                                      isCorrect
                                        ? 'bg-emerald-100 border-emerald-300 text-emerald-950 font-bold'
                                        : 'bg-white border-slate-200 text-slate-600'
                                    }`}
                                  >
                                    {q.type === 'benar_salah' ? '' : `${opt.id}. `}
                                    <MathText text={opt.text} />
                                  </li>
                                );
                              })}
                            </ul>
                          )}

                          <div className="text-xs font-bold text-emerald-900 bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2">
                            Kunci Jawaban (KJ): <MathText text={keyDisplay} />
                            {q.rubricNote && (
                              <span className="block font-normal text-slate-700 mt-0.5">
                                {q.rubricNote}
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>
              )}

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Form & Track Selection */}
                <div className="lg:col-span-7 bg-white border-2 border-slate-200 rounded-3xl p-6 space-y-6">
                  <div>
                    <label
                      htmlFor="student-name"
                      className="block font-display font-bold text-base text-slate-900 mb-2"
                    >
                      1. Siapa Nama Lengkap Kamu?
                    </label>
                    <input
                      id="student-name"
                      type="text"
                      value={studentName}
                      onChange={(e) => {
                        setStudentName(e.target.value);
                        if (nameError) setNameError('');
                      }}
                      placeholder="Contoh: Ahmad Al-Fatih (XI Soshum) / Zahra (Kelas X)"
                      className="w-full px-4 py-3 rounded-2xl border-2 border-sky-200 bg-sky-50/40 focus:bg-white focus:border-sky-400 focus:outline-none text-slate-900 font-medium transition-colors"
                    />
                    {nameError && (
                      <p className="mt-2 text-xs font-bold text-rose-600">{nameError}</p>
                    )}
                  </div>

                  <div>
                    <div className="font-display font-bold text-base text-slate-900 mb-2.5">
                      2. Pilih Paket Remedial Ekonomi
                    </div>

                    <div className="space-y-2.5">
                      {EXAM_PRESETS.map((preset) => {
                        const active = selectedPreset === preset.id;
                        return (
                          <button
                            key={preset.id}
                            type="button"
                            onClick={() => {
                              soundFX.playPop();
                              setSelectedPreset(preset.id);
                            }}
                            className={`w-full text-left p-4 rounded-2xl border-2 transition-all cursor-pointer flex items-start justify-between gap-3 ${
                              active
                                ? `${preset.accentBg} ${preset.accentBorder} shadow-xs scale-[1.01]`
                                : 'bg-slate-50 border-slate-200 hover:border-slate-300'
                            }`}
                          >
                            <div>
                              <div className="font-bold text-slate-900 text-sm sm:text-base">
                                {preset.title}
                              </div>
                              <div className="text-xs text-slate-600 mt-0.5">{preset.subtitle}</div>
                            </div>
                            <span className="text-xs font-mono-num font-bold text-slate-700 whitespace-nowrap shrink-0 mt-0.5">
                              {preset.badgeText}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {examFetchError && (
                    <div className="px-4 py-3 rounded-2xl bg-rose-50 border-2 border-rose-200 text-xs font-bold text-rose-700">
                      {examFetchError}
                    </div>
                  )}

                  <button
                    type="button"
                    disabled={isLoadingExam}
                    onClick={() => void startNewExam(false)}
                    className="bouncy-btn w-full py-4 px-6 rounded-2xl bg-amber-400 hover:bg-amber-300 disabled:opacity-60 border-b-4 border-amber-600 text-slate-900 font-display font-bold text-lg flex items-center justify-center gap-2 cursor-pointer disabled:cursor-wait"
                  >
                    <Maximize2 className="w-5 h-5" />
                    <span>
                      {isLoadingExam
                        ? 'Menyiapkan Soal Ujian...'
                        : 'Mulai Remedial Ekonomi (Layar Penuh!)'}
                    </span>
                  </button>
                </div>

                {/* Rules & Teacher Access Info Panel */}
                <div className="lg:col-span-5 space-y-4">
                  <div className="bg-pink-50 border-2 border-pink-200 rounded-3xl p-5 space-y-3">
                    <h2 className="font-display font-bold text-lg text-rose-900 flex items-center gap-2">
                      <ShieldAlert className="w-5 h-5 text-rose-600" />
                      <span>Aturan Main Anti-Nyontek</span>
                    </h2>
                    <ul className="space-y-2 text-sm text-slate-700">
                      <li>• Begitu mulai, layar otomatis masuk mode <strong>Fullscreen</strong>.</li>
                      <li>• Dilarang pindah tab, buka app lain, klik kanan, atau tekan Ctrl+C / Ctrl+V / F12.</li>
                      <li>• Maksimal pelanggaran cuma <strong>3 kali</strong>. Pelanggaran ke-4 langsung auto <strong>DISKUALIFIKASI! 🚓</strong></li>
                      <li>• Kalau nilai masih di bawah <strong>KKM 78</strong>, urutan soal &amp; opsi A-E bakal diacak ulang saat mengulang!</li>
                    </ul>
                  </div>

                  <div className="bg-emerald-50 border-2 border-emerald-200 rounded-3xl p-5 space-y-3">
                    <h2 className="font-display font-bold text-lg text-emerald-900 flex items-center gap-2">
                      <Lock className="w-5 h-5 text-emerald-700" />
                      <span>Keamanan Soal &amp; Kunci Jawaban</span>
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                      Daftar nomor soal dan kunci jawaban resmi (KJ) disembunyikan dari tampilan siswa
                      untuk menjaga kerahasiaan ujian. Guru dapat membuka pratinjau soal dan KJ melalui tombol{' '}
                      <strong>Mode Guru</strong> menggunakan passcode resmi.
                    </p>
                  </div>
                </div>
              </div>

              {resultHistory.length > 0 && (
                <div className="bg-white border-2 border-sky-200 rounded-3xl p-6 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h2 className="font-display font-bold text-xl text-slate-900 flex items-center gap-2">
                        <FileText className="w-5 h-5 text-sky-600" />
                        <span>Rekap Hasil Siswa ({resultHistory.length} Catatan)</span>
                      </h2>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Hasil lengkap tersimpan otomatis di halaman ini dan bisa diunduh dalam bentuk halaman web (.HTML) atau dicetak PDF.
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          soundFX.playPop();
                          downloadAllStudentsHTML(resultHistory);
                        }}
                        className="bouncy-btn px-4 py-2.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 border-b-3 border-emerald-600 text-slate-950 font-display font-bold text-sm inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <Download className="w-4 h-4" />
                        <span>Unduh Rekap 1 Halaman (.HTML)</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          clearResultHistory();
                          setResultHistory([]);
                        }}
                        className="bouncy-btn p-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 border-2 border-rose-200 text-rose-700 cursor-pointer"
                        title="Hapus semua riwayat nilai"
                        aria-label="Hapus semua riwayat nilai"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm border-collapse">
                      <thead>
                        <tr className="border-b-2 border-slate-100 text-xs text-slate-500">
                          <th className="py-2 pr-3">Siswa</th>
                          <th className="py-2 pr-3">Paket</th>
                          <th className="py-2 pr-3">Skor</th>
                          <th className="py-2 pr-3">Status</th>
                          <th className="py-2 pr-3">Tanggal</th>
                          <th className="py-2 text-right">Halaman Hasil</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {resultHistory.slice(0, 10).map((rec) => (
                          <tr key={rec.id} className="hover:bg-slate-50/70">
                            <td className="py-2.5 pr-3 font-bold text-slate-900">{rec.studentName}</td>
                            <td className="py-2.5 pr-3 text-xs text-slate-600">{rec.presetTitle}</td>
                            <td className="py-2.5 pr-3 font-mono-num font-bold text-slate-900">
                              {rec.score}/100
                            </td>
                            <td className="py-2.5 pr-3 text-xs font-bold">
                              <span
                                className={
                                  rec.status === 'LULUS'
                                    ? 'text-emerald-700'
                                    : rec.status === 'DISKUALIFIKASI'
                                    ? 'text-rose-700'
                                    : 'text-amber-700'
                                }
                              >
                                {rec.status}
                              </span>
                            </td>
                            <td className="py-2.5 pr-3 text-xs text-slate-500 whitespace-nowrap">
                              {rec.dateFormatted}
                            </td>
                            <td className="py-2.5 text-right space-x-3 whitespace-nowrap">
                              <button
                                type="button"
                                onClick={() => {
                                  soundFX.playPop();
                                  setViewingRecord(rec);
                                  setPhase('result');
                                }}
                                className="text-xs font-bold text-sky-700 hover:underline cursor-pointer"
                              >
                                Buka Hasil
                              </button>
                              <button
                                type="button"
                                onClick={() => downloadStudentResultHTML(rec)}
                                className="text-xs font-bold text-emerald-700 hover:underline cursor-pointer"
                              >
                                Unduh HTML
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ==================== PHASE 2: EXAM ==================== */}
          {phase === 'exam' && currentQuestion && (
            <div className="animate-pop grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Question Stage */}
              <div className="lg:col-span-8 bg-white border-2 border-sky-200 rounded-3xl p-5 sm:p-7 space-y-6 shadow-xs">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b-2 border-slate-100">
                  <div className="text-xs sm:text-sm font-bold text-slate-500">
                    <span>
                      Soal {currentIndex + 1} dari {questions.length}
                    </span>
                    <span className="mx-2" aria-hidden="true">·</span>
                    <span className="text-sky-700">{TRACK_LABELS[currentQuestion.track]}</span>
                    <span className="mx-2" aria-hidden="true">·</span>
                    <span className="text-pink-600">{currentQuestion.topic}</span>
                  </div>
                  <div className="text-xs font-bold text-slate-600">
                    {currentQuestion.type === 'pg_kompleks'
                      ? `Pilihan Ganda Kompleks (${(answers[currentQuestion.uid] ?? []).length}/${currentQuestion.selectCount})`
                      : currentQuestion.type === 'benar_salah'
                      ? 'Benar / Salah'
                      : currentQuestion.type === 'isian_singkat'
                      ? 'Isian Singkat'
                      : 'Pilihan Ganda'}
                  </div>
                </div>

                {/* Stimulus: Reading Passage / Data Table / Rules */}
                {currentQuestion.stimulus && (
                  <div className="bg-sky-50/70 border-2 border-sky-200 rounded-2xl p-4 sm:p-5 space-y-3 text-sm text-slate-700 select-none">
                    {currentQuestion.stimulus.title && (
                      <div className="font-display font-bold text-base text-slate-900">
                        {currentQuestion.stimulus.title}
                      </div>
                    )}
                    {currentQuestion.stimulus.paragraphs?.map((para, pIdx) => (
                      <p key={pIdx} className="leading-relaxed">
                        {para}
                      </p>
                    ))}
                    {currentQuestion.stimulus.table && (
                      <div className="overflow-x-auto pt-1">
                        <table className="w-full text-left text-xs sm:text-sm border-collapse bg-white rounded-xl overflow-hidden border border-sky-200">
                          <thead>
                            <tr className="bg-sky-100 text-slate-900">
                              {currentQuestion.stimulus.table.headers.map((h, hIdx) => (
                                <th key={hIdx} className="py-2 px-3 border-b border-sky-200 font-bold">
                                  {h}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {currentQuestion.stimulus.table.rows.map((row, rIdx) => (
                              <tr key={rIdx}>
                                {row.map((cell, cIdx) => (
                                  <td key={cIdx} className="py-2 px-3 text-slate-800">
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                        {currentQuestion.stimulus.table.caption && (
                          <div className="text-[11px] italic text-slate-500 mt-1.5 text-center">
                            {currentQuestion.stimulus.table.caption}
                          </div>
                        )}
                      </div>
                    )}
                    {currentQuestion.stimulus.rules && (
                      <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-950 space-y-1">
                        <div className="font-bold">Aturan Isian Singkat:</div>
                        <ol className="list-decimal list-inside space-y-0.5">
                          {currentQuestion.stimulus.rules.map((r, rIdx) => (
                            <li key={rIdx}>{r}</li>
                          ))}
                        </ol>
                      </div>
                    )}
                  </div>
                )}

                {/* Question Prompt */}
                <div className="text-base sm:text-lg font-semibold text-slate-900 leading-relaxed select-none whitespace-pre-line">
                  <MathText text={currentQuestion.prompt} />
                </div>

                {/* Optional SVG Chart */}
                {currentQuestion.graph && (
                  <div className="py-1">
                    <MathGraph spec={currentQuestion.graph} />
                  </div>
                )}

                {limitHint && (
                  <div className="bg-amber-100 border-2 border-amber-300 rounded-2xl px-4 py-2.5 text-xs sm:text-sm font-bold text-amber-900">
                    {limitHint}
                  </div>
                )}

                {gradeError && (
                  <div className="bg-rose-100 border-2 border-rose-300 rounded-2xl px-4 py-3 text-xs sm:text-sm font-bold text-rose-800 flex flex-wrap items-center justify-between gap-2">
                    <span>{gradeError}</span>
                    <button
                      type="button"
                      onClick={finishExam}
                      className="px-3 py-1.5 rounded-xl bg-rose-600 text-white text-xs font-bold cursor-pointer"
                    >
                      Coba Kirim Lagi
                    </button>
                  </div>
                )}

                {/* Answer Input or Options */}
                {currentQuestion.type === 'isian_singkat' ? (
                  <div className="space-y-2.5 bg-slate-50 border-2 border-slate-200 rounded-2xl p-5">
                    <label
                      htmlFor={`isian-${currentQuestion.uid}`}
                      className="block font-display font-bold text-sm text-slate-800"
                    >
                      Ketik Jawaban Isian Singkat Kamu:
                    </label>
                    <input
                      id={`isian-${currentQuestion.uid}`}
                      type="text"
                      value={answers[currentQuestion.uid]?.[0] ?? ''}
                      onChange={(e) => handleShortAnswerChange(currentQuestion, e.target.value)}
                      placeholder="Tulis satu kata huruf kecil atau angka..."
                      autoComplete="off"
                      className="w-full px-4 py-3.5 rounded-xl border-2 border-sky-300 bg-white focus:border-sky-500 focus:outline-none font-mono-num text-base sm:text-lg font-bold text-slate-900"
                    />
                    {currentQuestion.unitHint && (
                      <p className="text-xs font-medium text-slate-500">
                        Petunjuk format: {currentQuestion.unitHint}
                      </p>
                    )}
                  </div>
                ) : (
                  <div className="space-y-3">
                    {currentQuestion.shuffledOptions.map((opt, idx) => {
                      const selectedIds = answers[currentQuestion.uid] ?? [];
                      const isSelected = selectedIds.includes(opt.id);
                      const letter = OPTION_LETTERS[idx] ?? opt.id;

                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => handleSelectOption(currentQuestion, opt.id)}
                          className={`bouncy-btn w-full text-left p-4 rounded-2xl border-2 flex items-center gap-3.5 cursor-pointer select-none ${
                            isSelected
                              ? 'bg-sky-100 border-sky-400 text-slate-900 shadow-xs'
                              : 'bg-slate-50 hover:bg-amber-50/70 border-slate-200 text-slate-800'
                          }`}
                        >
                          <span
                            className={`w-9 h-9 rounded-xl font-display font-bold text-sm flex items-center justify-center shrink-0 border-2 ${
                              isSelected
                                ? 'bg-sky-500 border-sky-600 text-white'
                                : 'bg-white border-slate-300 text-slate-700'
                            }`}
                          >
                            {letter}
                          </span>
                          <span className="text-sm sm:text-base font-medium flex-1">
                            <MathText text={opt.text} />
                          </span>
                          {currentQuestion.type === 'pg_kompleks' && (
                            <span
                              className={`w-5 h-5 rounded-md border-2 flex items-center justify-center text-xs font-bold shrink-0 ${
                                isSelected
                                  ? 'bg-sky-500 border-sky-600 text-white'
                                  : 'bg-white border-slate-300'
                              }`}
                            >
                              {isSelected ? '✓' : ''}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Prev / Next Navigation */}
                <div className="flex items-center justify-between gap-3 pt-4 border-t-2 border-slate-100">
                  <button
                    type="button"
                    disabled={currentIndex === 0 || isSubmittingGrade}
                    onClick={() => {
                      soundFX.playPop();
                      setLimitHint('');
                      setCurrentIndex((i) => Math.max(0, i - 1));
                    }}
                    className="bouncy-btn px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-slate-800 font-bold text-sm flex items-center gap-1.5 cursor-pointer disabled:cursor-not-allowed"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Sebelumnya</span>
                  </button>

                  {currentIndex < questions.length - 1 ? (
                    <button
                      type="button"
                      disabled={isSubmittingGrade}
                      onClick={() => {
                        soundFX.playPop();
                        setLimitHint('');
                        setCurrentIndex((i) => Math.min(questions.length - 1, i + 1));
                      }}
                      className="bouncy-btn px-5 py-2.5 rounded-xl bg-sky-400 hover:bg-sky-300 border-b-3 border-sky-600 text-slate-950 font-bold text-sm flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>Lanjut Soal Berikutnya</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled={isSubmittingGrade}
                      onClick={finishExam}
                      className="bouncy-btn px-5 py-2.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 disabled:opacity-60 border-b-3 border-emerald-600 text-slate-950 font-bold text-sm flex items-center gap-1.5 cursor-pointer"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>{isSubmittingGrade ? 'Mengoreksi...' : 'Kumpulkan Ujian!'}</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Right Sidebar: Mascot + Question Grid */}
              <div className="lg:col-span-4 space-y-5">
                <div className="bg-amber-50 border-2 border-amber-200 rounded-3xl p-5 flex flex-col items-center">
                  <Mascot mood={examMascotMood} size="md" caption={examMascotCaption} />
                  <div className="mt-3 text-xs font-semibold text-slate-600 text-center">
                    Peserta: <span className="font-bold text-slate-900">{studentName}</span> · Percobaan ke-{attemptCount}
                  </div>
                </div>

                <div className="bg-white border-2 border-slate-200 rounded-3xl p-5 space-y-4">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-600">
                    <span>Peta Nomor Soal</span>
                    <span className="font-mono-num">
                      {answeredCount}/{questions.length} Terisi
                    </span>
                  </div>

                  <div className="grid grid-cols-5 gap-2 max-h-60 overflow-y-auto pr-1">
                    {questions.map((q, idx) => {
                      const isCurrent = idx === currentIndex;
                      const ans = answers[q.uid] ?? [];
                      const isDone =
                        q.type === 'isian_singkat'
                          ? (ans[0] ?? '').trim().length > 0
                          : ans.length > 0;
                      return (
                        <button
                          key={q.uid}
                          type="button"
                          onClick={() => {
                            soundFX.playPop();
                            setLimitHint('');
                            setCurrentIndex(idx);
                          }}
                          className={`bouncy-btn h-10 rounded-xl font-mono-num font-bold text-sm border-2 cursor-pointer ${
                            isCurrent
                              ? 'bg-amber-300 border-amber-500 text-slate-900'
                              : isDone
                              ? 'bg-emerald-100 border-emerald-300 text-emerald-900'
                              : 'bg-slate-50 border-slate-200 text-slate-600 hover:border-slate-300'
                          }`}
                        >
                          {idx + 1}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    disabled={isSubmittingGrade}
                    onClick={finishExam}
                    className="bouncy-btn w-full py-3 px-4 rounded-2xl bg-emerald-400 hover:bg-emerald-300 disabled:opacity-60 border-b-4 border-emerald-600 text-slate-950 font-display font-bold text-sm cursor-pointer"
                  >
                    {isSubmittingGrade ? 'Mengoreksi Nilai...' : 'Selesai & Hitung Nilai Sekarang'}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ==================== PHASE 3: RESULT ==================== */}
          {phase === 'result' && (viewingRecord || latestRecord) && (() => {
            const activeRec = (viewingRecord ?? latestRecord)!;
            const recScore = activeRec.score;
            const recPassed = recScore >= KKM && activeRec.status !== 'DISKUALIFIKASI';
            const benarCount = activeRec.details.filter((d) => d.status === 'Benar').length;
            const sebagianCount = activeRec.details.filter((d) => d.status === 'Sebagian').length;
            const salahCount = activeRec.details.filter((d) => d.status === 'Salah').length;
            const kosongCount = activeRec.details.filter((d) => d.status === 'Kosong').length;
            const hasKeys = activeRec.details.some((d) => Boolean(d.correctAnswer));

            return (
              <div className="animate-pop space-y-6">
                <ConfettiCanvas active={recPassed && !viewingRecord} />

                {recPassed ? (
                  <div className="space-y-6">
                    <div className="no-print bg-gradient-to-br from-emerald-50 via-amber-50 to-sky-50 border-3 border-emerald-300 rounded-3xl p-6 sm:p-8 text-center space-y-4">
                      <div className="flex justify-center">
                        <Mascot
                          mood="party"
                          size="lg"
                          caption="Aseeeek! Kucing Mochi ikut joget dangdut!"
                        />
                      </div>
                      <h1 className="font-display text-3xl sm:text-4xl font-bold text-emerald-900">
                        MANTAP! Nilaimu {recScore}! Calon Ekonom Andal Masa Depan! 🥳🎉
                      </h1>
                      <p className="text-slate-700 text-sm sm:text-base max-w-xl mx-auto">
                        Keren betul, {activeRec.studentName}! Kamu berhasil menembus KKM {KKM} dengan skor{' '}
                        <strong className="font-mono-num">{recScore}/100</strong> ({activeRec.earnedPoints} dari{' '}
                        {activeRec.totalQuestions} poin penuh). Ringkasan hasil ujianmu ada di bawah ini!
                      </p>
                    </div>

                    {/* Graduation Certificate Card */}
                    <div className="bg-white border-4 border-amber-300 rounded-3xl p-6 sm:p-10 shadow-sm relative overflow-hidden">
                      <div className="border-2 border-dashed border-sky-300 rounded-2xl p-6 sm:p-8 text-center space-y-5 bg-gradient-to-b from-amber-50/40 to-white">
                        <div className="flex justify-center">
                          <div className="w-16 h-16 rounded-2xl bg-amber-100 border-2 border-amber-300 flex items-center justify-center text-amber-600">
                            <Award className="w-9 h-9" />
                          </div>
                        </div>
                        <div className="space-y-1">
                          <div className="text-xs font-bold tracking-widest uppercase text-sky-700">
                            Sertifikat Kelulusan Resmi Anti-Nyontek
                          </div>
                          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                            Sertifikat Juara Ekonomi — SMA Ar Rohmah Bogor IIBS
                          </h2>
                        </div>

                        <div className="py-2">
                          <div className="text-sm text-slate-500">Diberikan dengan penuh hormat kepada:</div>
                          <div className="font-display text-2xl sm:text-4xl font-bold text-pink-600 mt-1">
                            {activeRec.studentName}
                          </div>
                        </div>

                        <p className="text-sm sm:text-base text-slate-700 max-w-lg mx-auto">
                          Telah menaklukkan <strong>{activeRec.presetTitle}</strong> dengan penuh kejujuran
                          (pelanggaran: {activeRec.violations}/{MAX_VIOLATIONS}) dan meraih predikat{' '}
                          <strong>{recScore >= 90 ? 'Sangat Cemerlang (Cum Laude!)' : 'Lulus KKM Dengan Keren'}</strong>.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-lg mx-auto pt-3 border-t border-slate-200 text-sm">
                          <div>
                            <div className="text-xs text-slate-500">Skor Akhir</div>
                            <div className="font-display font-bold text-2xl text-emerald-700 font-mono-num">
                              {recScore} / 100
                            </div>
                          </div>
                          <div>
                            <div className="text-xs text-slate-500">Tanggal Ujian</div>
                            <div className="font-bold text-slate-800 mt-1">{activeRec.dateFormatted || formattedDate}</div>
                          </div>
                          <div>
                            <div className="text-xs text-slate-500">Pengesahan</div>
                            <div className="font-bold text-slate-800 mt-1">Kucing Mochi 🐾</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="bg-gradient-to-br from-rose-50 via-amber-50 to-sky-50 border-3 border-rose-200 rounded-3xl p-6 sm:p-10 text-center space-y-6">
                    <div className="flex justify-center">
                      <Mascot
                        mood="crying"
                        size="lg"
                        caption="Huaaa jangan sedih, Mochi temenin ngulang ya! 😿"
                      />
                    </div>
                    <div className="space-y-2">
                      <div className="text-sm font-bold text-rose-600 font-mono-num">
                        SKOR KAMU: {recScore} / 100 · TARGET KKM: {KKM} · STATUS: {activeRec.status}
                      </div>
                      <h1 className="font-display text-2xl sm:text-4xl font-bold text-slate-900">
                        {activeRec.status === 'DISKUALIFIKASI'
                          ? 'DISKUALIFIKASI KARENA KEBANYAKAN JALAN-JALAN! 🚓'
                          : `Waduh, nilaimu ${recScore}. Kurang dikit lagi padahal KKM-nya 78! Yuk cek status jawabanmu & coba lagi sampai tembus! 😂`}
                      </h1>
                      <p className="text-slate-600 text-sm sm:text-base max-w-xl mx-auto">
                        Tenang {activeRec.studentName}, kegagalan itu cuma kemenangan yang ketunda sebentar!
                        Lihat ringkasan status jawabanmu di bawah ini, lalu klik tombol ulang supaya soal &amp; opsi A-E diacak baru!
                      </p>
                    </div>

                    {!viewingRecord && (
                      <div className="no-print flex flex-wrap items-center justify-center gap-3 pt-2">
                        <button
                          type="button"
                          onClick={() => void handleRetryShuffled()}
                          className="bouncy-btn px-7 py-4 rounded-2xl bg-amber-400 hover:bg-amber-300 border-b-4 border-amber-600 text-slate-950 font-display font-bold text-lg flex items-center gap-2 cursor-pointer"
                        >
                          <RotateCcw className="w-5 h-5" />
                          <span>Kerjakan Ulang (Acak Soal!)</span>
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {/* Action Bar */}
                <div className="no-print flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="bouncy-btn px-5 py-3 rounded-2xl bg-sky-400 hover:bg-sky-300 border-b-4 border-sky-600 text-slate-950 font-display font-bold text-sm sm:text-base flex items-center gap-2 cursor-pointer"
                  >
                    <Printer className="w-5 h-5" />
                    <span>Cetak / Simpan PDF Halaman Ini</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      soundFX.playPop();
                      downloadStudentResultHTML(activeRec);
                    }}
                    className="bouncy-btn px-5 py-3 rounded-2xl bg-emerald-400 hover:bg-emerald-300 border-b-4 border-emerald-600 text-slate-950 font-display font-bold text-sm sm:text-base flex items-center gap-2 cursor-pointer"
                  >
                    <FileText className="w-5 h-5" />
                    <span>Unduh Halaman Hasil (.HTML)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setViewingRecord(null);
                      setPhase('welcome');
                    }}
                    className="bouncy-btn px-5 py-3 rounded-2xl bg-amber-300 hover:bg-amber-200 border-b-4 border-amber-500 text-slate-900 font-display font-bold text-sm sm:text-base cursor-pointer"
                  >
                    Kembali ke Beranda
                  </button>
                </div>

                {/* Ringkasan & Rincian */}
                <div className="bg-white border-2 border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-slate-100 pb-4">
                    <div>
                      <h3 className="font-display font-bold text-xl sm:text-2xl text-slate-900">
                        Laporan Hasil Ujian — {activeRec.studentName}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                        {activeRec.presetTitle} · {activeRec.dateFormatted} · Percobaan ke-{activeRec.attemptCount}
                      </p>
                    </div>
                    <div
                      className={`px-4 py-1.5 rounded-xl border-2 text-xs sm:text-sm font-bold ${
                        recPassed
                          ? 'bg-emerald-100 border-emerald-300 text-emerald-900'
                          : 'bg-rose-100 border-rose-300 text-rose-900'
                      }`}
                    >
                      {activeRec.status} (KKM {KKM})
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                    <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3.5">
                      <div className="text-xs text-slate-500">Skor Akhir</div>
                      <div className="font-display font-bold text-2xl text-slate-900 font-mono-num">
                        {recScore}/100
                      </div>
                    </div>
                    <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3.5">
                      <div className="text-xs text-slate-500">Poin Total</div>
                      <div className="font-display font-bold text-xl text-slate-900 font-mono-num">
                        {activeRec.earnedPoints}/{activeRec.totalQuestions}
                      </div>
                    </div>
                    <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-3.5">
                      <div className="text-xs text-emerald-700">Benar Sempurna</div>
                      <div className="font-display font-bold text-2xl text-emerald-800 font-mono-num">
                        {benarCount}{sebagianCount > 0 ? ` (+${sebagianCount})` : ''}
                      </div>
                    </div>
                    <div className="bg-rose-50 border border-rose-200 rounded-2xl p-3.5">
                      <div className="text-xs text-rose-700">Salah / Kosong</div>
                      <div className="font-display font-bold text-2xl text-rose-800 font-mono-num">
                        {salahCount} / {kosongCount}
                      </div>
                    </div>
                    <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3.5">
                      <div className="text-xs text-amber-800">Pelanggaran</div>
                      <div className="font-display font-bold text-2xl text-amber-900 font-mono-num">
                        {activeRec.violations}/{MAX_VIOLATIONS}
                      </div>
                    </div>
                    <div className="bg-sky-50 border border-sky-200 rounded-2xl p-3.5">
                      <div className="text-xs text-sky-800">Durasi</div>
                      <div className="font-bold text-sm text-sky-900 mt-1">
                        {formatDuration(activeRec.durationUsedSec)}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="font-display font-bold text-lg text-slate-900">
                        Rincian Jawaban{hasKeys ? ', Kunci Benar & Pembahasan' : ' Siswa'} ({activeRec.details.length} Soal)
                      </h4>
                      {!hasKeys && (
                        <span className="text-xs font-semibold text-slate-500">
                          Kunci jawaban (KJ) &amp; pembahasan rubrik hanya tersedia di Mode Guru.
                        </span>
                      )}
                    </div>

                    <div className="space-y-3">
                      {activeRec.details.map((d) => {
                        const isPerfect = d.status === 'Benar';
                        const isPartial = d.status === 'Sebagian';
                        return (
                          <div
                            key={d.no}
                            className={`p-4 rounded-2xl border-2 space-y-2 ${
                              isPerfect
                                ? 'bg-emerald-50/50 border-emerald-200'
                                : isPartial
                                ? 'bg-amber-50/60 border-amber-200'
                                : 'bg-rose-50/50 border-rose-200'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2 text-xs font-bold">
                              <span className="text-slate-600">
                                Soal {d.no} · {d.trackLabel}
                                {typeof d.pdfNumber === 'number' ? ` #${d.pdfNumber}` : ''} · {d.topic}
                              </span>
                              <span
                                className={
                                  isPerfect
                                    ? 'text-emerald-700'
                                    : isPartial
                                    ? 'text-amber-700'
                                    : 'text-rose-700'
                                }
                              >
                                {d.status}
                              </span>
                            </div>
                            <div className="text-sm font-semibold text-slate-900 whitespace-pre-line">
                              <MathText text={d.prompt} />
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700 pt-1">
                              <div>
                                <strong>Jawaban Siswa:</strong>{' '}
                                <MathText text={d.studentAnswer} />
                              </div>
                              {d.correctAnswer && (
                                <div className="text-emerald-800">
                                  <strong>Kunci Benar:</strong>{' '}
                                  <MathText text={d.correctAnswer} />
                                </div>
                              )}
                            </div>
                            {d.rubricNote && (
                              <div className="text-xs text-slate-600 bg-white/80 border border-slate-200 rounded-xl px-3 py-2">
                                <strong>Pembahasan Rubrik:</strong> {d.rubricNote}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            );
          })()}

          {/* ==================== PHASE 4: DISQUALIFIED ==================== */}
          {phase === 'disqualified' && latestRecord && (
            <div className="animate-pop space-y-6">
              <div className="bg-rose-50 border-4 border-rose-300 rounded-3xl p-7 sm:p-10 text-center space-y-6 max-w-3xl mx-auto">
                <div className="flex justify-center">
                  <Mascot
                    mood="crying"
                    size="lg"
                    caption="Waduh, sirene bunyi terus! Kamu diangkut mobil patroli! 🚓"
                  />
                </div>
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-2 text-rose-700 font-bold text-sm">
                    <XCircle className="w-5 h-5" />
                    <span>BATAS PELANGGARAN TERLAMPAUI ({violations}/{MAX_VIOLATIONS})</span>
                  </div>
                  <h1 className="font-display text-3xl sm:text-4xl font-bold text-rose-900">
                    DISKUALIFIKASI KARENA KEBANYAKAN JALAN-JALAN! 🚓
                  </h1>
                  <p className="text-slate-700 text-sm sm:text-base">
                    Aduh {studentName}, kamu keluar layar/tab lebih dari 3 kali nih. Ujian otomatis dihentikan oleh Sistem Keamanan Kucing Mochi!
                  </p>
                </div>

                <div className="no-print flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => void handleRetryShuffled()}
                    className="bouncy-btn px-7 py-4 rounded-2xl bg-amber-400 hover:bg-amber-300 border-b-4 border-amber-600 text-slate-950 font-display font-bold text-lg inline-flex items-center gap-2 cursor-pointer"
                  >
                    <RotateCcw className="w-5 h-5" />
                    <span>Mulai Ulang (Janji Gak Kabur Lagi!)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      soundFX.playPop();
                      downloadStudentResultHTML(latestRecord);
                    }}
                    className="bouncy-btn px-5 py-4 rounded-2xl bg-emerald-400 hover:bg-emerald-300 border-b-4 border-emerald-600 text-slate-950 font-display font-bold text-base inline-flex items-center gap-2 cursor-pointer"
                  >
                    <FileText className="w-5 h-5" />
                    <span>Unduh Berita Acara (.HTML)</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* ==================== TEACHER PASSCODE MODAL ==================== */}
      {showTeacherModal && phase !== 'exam' && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="teacher-modal-title"
        >
          <div className="animate-pop bg-white border-3 border-amber-300 rounded-3xl p-6 sm:p-7 max-w-md w-full space-y-5 shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-2xl bg-amber-100 border-2 border-amber-300 flex items-center justify-center text-amber-800">
                  <KeyRound className="w-5 h-5" />
                </div>
                <div>
                  <h2 id="teacher-modal-title" className="font-display text-xl font-bold text-slate-900">
                    {teacherConfigured === false
                      ? 'Atur Passcode Guru'
                      : 'Masuk Mode Guru'}
                  </h2>
                  <p className="text-xs text-slate-500">
                    {teacherConfigured === false
                      ? 'Belum ada passcode aktif. Buat passcode guru pertama kali.'
                      : 'Masukkan passcode guru untuk membuka daftar soal & KJ.'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowTeacherModal(false)}
                className="p-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 cursor-pointer"
                aria-label="Tutup"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {teacherConfigured === null ? (
              <div className="py-4 text-center text-sm text-slate-600">
                Memeriksa status akses guru...
              </div>
            ) : teacherConfigured === false ? (
              <form onSubmit={(e) => void handleTeacherSetupSubmit(e)} className="space-y-4">
                <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3 text-xs text-amber-950 leading-relaxed">
                  Passcode ini digunakan untuk mengunci Daftar Soal Pilihan dan Kunci Jawaban (KJ)
                  agar hanya dapat diakses oleh guru.
                </div>

                <div>
                  <label
                    htmlFor="teacher-passcode-setup"
                    className="block text-xs font-bold text-slate-700 mb-1.5"
                  >
                    Buat Passcode Guru (minimal 4 karakter)
                  </label>
                  <div className="relative">
                    <input
                      id="teacher-passcode-setup"
                      type={showPasscodeText ? 'text' : 'password'}
                      value={passcodeInput}
                      onChange={(e) => setPasscodeInput(e.target.value)}
                      placeholder="Masukkan passcode baru..."
                      autoFocus
                      className="w-full px-4 py-3 pr-11 rounded-2xl border-2 border-sky-200 focus:border-sky-400 focus:outline-none text-sm font-semibold text-slate-900"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPasscodeText((v) => !v)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-800 cursor-pointer"
                      aria-label={showPasscodeText ? 'Sembunyikan passcode' : 'Tampilkan passcode'}
                    >
                      {showPasscodeText ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="teacher-passcode-confirm"
                    className="block text-xs font-bold text-slate-700 mb-1.5"
                  >
                    Ulangi Passcode Guru
                  </label>
                  <input
                    id="teacher-passcode-confirm"
                    type={showPasscodeText ? 'text' : 'password'}
                    value={confirmPasscodeInput}
                    onChange={(e) => setConfirmPasscodeInput(e.target.value)}
                    placeholder="Ketik ulang passcode..."
                    className="w-full px-4 py-3 rounded-2xl border-2 border-sky-200 focus:border-sky-400 focus:outline-none text-sm font-semibold text-slate-900"
                  />
                </div>

                {teacherAuthError && (
                  <p className="text-xs font-bold text-rose-600">{teacherAuthError}</p>
                )}

                <button
                  type="submit"
                  disabled={isAuthenticatingTeacher}
                  className="bouncy-btn w-full py-3.5 px-5 rounded-2xl bg-emerald-400 hover:bg-emerald-300 disabled:opacity-60 border-b-4 border-emerald-600 text-slate-950 font-display font-bold text-base cursor-pointer"
                >
                  {isAuthenticatingTeacher ? 'Menyimpan...' : 'Simpan & Buka Mode Guru'}
                </button>
              </form>
            ) : (
              <form onSubmit={(e) => void handleTeacherLoginSubmit(e)} className="space-y-4">
                <div>
                  <label
                    htmlFor="teacher-passcode-login"
                    className="block text-xs font-bold text-slate-700 mb-1.5"
                  >
                    Passcode Guru {teacherEnvConfigured ? '(Dikelola dari Secrets)' : ''}
                  </label>
                  <div className="relative">
                    <input
                      id="teacher-passcode-login"
                      type={showPasscodeText ? 'text' : 'password'}
                      value={passcodeInput}
                      onChange={(e) => setPasscodeInput(e.target.value)}
                      placeholder="Masukkan passcode guru..."
                      autoFocus
                      className="w-full px-4 py-3 pr-11 rounded-2xl border-2 border-sky-200 focus:border-sky-400 focus:outline-none text-sm font-semibold text-slate-900"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPasscodeText((v) => !v)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-800 cursor-pointer"
                      aria-label={showPasscodeText ? 'Sembunyikan passcode' : 'Tampilkan passcode'}
                    >
                      {showPasscodeText ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {teacherAuthError && (
                  <p className="text-xs font-bold text-rose-600">{teacherAuthError}</p>
                )}

                <button
                  type="submit"
                  disabled={isAuthenticatingTeacher}
                  className="bouncy-btn w-full py-3.5 px-5 rounded-2xl bg-amber-400 hover:bg-amber-300 disabled:opacity-60 border-b-4 border-amber-600 text-slate-950 font-display font-bold text-base cursor-pointer"
                >
                  {isAuthenticatingTeacher ? 'Memverifikasi...' : 'Buka Daftar Soal & KJ'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* ==================== ANTI-CHEAT POP-UP MODAL ==================== */}
      {showWarningModal && phase === 'exam' && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="anticheat-title"
        >
          <div className="animate-pop bg-white border-4 border-rose-400 rounded-3xl p-6 sm:p-8 max-w-lg w-full text-center space-y-5 shadow-2xl">
            <div className="flex justify-center">
              <Mascot mood="panic" size="lg" />
            </div>

            <div className="space-y-2">
              <div className="text-xs font-bold text-rose-600 font-mono-num">
                PELANGGARAN KE-{violations} DARI MAKSIMAL {MAX_VIOLATIONS}
              </div>
              <h2 id="anticheat-title" className="font-display text-2xl sm:text-3xl font-bold text-rose-900">
                HEH MAU KE MANA?! JANGAN NYONTEK YA! Balik ke layar penuh sekarang atau kucing ini menangis! 😿
              </h2>
              <p className="text-sm text-slate-600 font-medium">{warningReason}</p>
            </div>

            <button
              type="button"
              onClick={async () => {
                soundFX.playPop();
                await enterFullscreen();
                setShowWarningModal(false);
              }}
              className="bouncy-btn w-full py-4 px-5 rounded-2xl bg-rose-500 hover:bg-rose-400 border-b-4 border-rose-700 text-white font-display font-bold text-base sm:text-lg flex items-center justify-center gap-2 cursor-pointer"
            >
              <Maximize2 className="w-5 h-5" />
              <span>Ampun! Balik ke Layar Penuh Sekarang!</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
