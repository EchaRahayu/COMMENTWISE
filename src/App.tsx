import Home from './pages/Home';
import React, { useState, useEffect, useMemo } from 'react';
import {
  CASE_METADATA,
  QUESTION_BANK,
  CASE_SCENES,
  RANK_TIERS
} from './data/caseData';
import {
  CaseAttemptRecord,
  DetectiveSaveState,
  EvidenceHotspot,
  GameStage,
  OptionKey
} from './types/game';
import {
  DetectivePortrait,
  VisualNovelDialogue,
  InteractiveCrimeScene
} from './components/DetectiveVisuals';
import {
  Shield,
  Search,
  Scale,
  FileCheck2,
  Award,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  CheckCircle2,
  XCircle,
  Sparkles,
  HeartHandshake,
  MapPin,
  Lock,
  Compass,
  BadgeCheck,
  FolderOpen
} from 'lucide-react';

const STORAGE_KEY = 'commentwise_detective_save_v3';

const DEFAULT_SAVE: DetectiveSaveState = {
  detectiveName: '',
  xp: 0,
  completedCases: {},
  history: []
};

const CASE_PIN_POSITIONS: Record<string, { x: number; y: number }> = {
  'CASE 001': { x: 22, y: 34 },
  'CASE 002': { x: 52, y: 28 },
  'CASE 003': { x: 78, y: 40 },
  'CASE 004': { x: 34, y: 68 },
  'CASE 005': { x: 68, y: 70 }
};

const formatDetectiveTitle = (rawName: string): string => {
  const clean = rawName.trim();
  if (!clean) return 'Detektif Tanpa Nama';
  return /^detektif\s+/i.test(clean) ? clean : `Detektif ${clean}`;
};

export function App() {
  const [showGame, setShowGame] = useState(false);
  const [saveState, setSaveState] = useState<DetectiveSaveState>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        return { ...DEFAULT_SAVE, ...JSON.parse(raw) };
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_SAVE;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(saveState));
    } catch {
      // ignore storage errors
    }
  }, [saveState]);

  const [onboardingInput, setOnboardingInput] = useState<string>('');
  const [stage, setStage] = useState<GameStage>('HQ');
  const [selectedCaseId, setSelectedCaseId] = useState<string>('CASE 001');
  const [previewCaseId, setPreviewCaseId] = useState<string>('CASE 001');
  const [inspectedHotspots, setInspectedHotspots] = useState<string[]>([]);
  const [activeHotspot, setActiveHotspot] = useState<EvidenceHotspot | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<string, OptionKey>>({});
  const [selectedVerdictId, setSelectedVerdictId] = useState<string | null>(null);
  const [latestReport, setLatestReport] = useState<CaseAttemptRecord | null>(null);
  const [editingName, setEditingName] = useState<boolean>(false);
  const [nameInput, setNameInput] = useState<string>(saveState.detectiveName);
  const [showFinaleModal, setShowFinaleModal] = useState<boolean>(false);

  const isRegistered = saveState.detectiveName.trim().length > 0;

  const activeCaseMeta = useMemo(
    () => CASE_METADATA.find((c) => c.caseId === selectedCaseId) || CASE_METADATA[0],
    [selectedCaseId]
  );

  const previewCaseMeta = useMemo(
    () => CASE_METADATA.find((c) => c.caseId === previewCaseId) || CASE_METADATA[0],
    [previewCaseId]
  );

  const activeScene = useMemo(
    () => CASE_SCENES[selectedCaseId] || CASE_SCENES['CASE 001'],
    [selectedCaseId]
  );

  const previewScene = useMemo(
    () => CASE_SCENES[previewCaseId] || CASE_SCENES['CASE 001'],
    [previewCaseId]
  );

  const caseQuestions = useMemo(
    () => QUESTION_BANK.filter((q) => q.caseId === selectedCaseId),
    [selectedCaseId]
  );

  const currentRank = useMemo(() => {
    let rank = RANK_TIERS[0];
    for (const tier of RANK_TIERS) {
      if (saveState.xp >= tier.minXp) rank = tier;
    }
    return rank;
  }, [saveState.xp]);

  const stats = useMemo(() => {
    const completedList = Object.values(saveState.completedCases);
    const totalCompleted = completedList.length;
    const avgScore =
      totalCompleted > 0
        ? Math.round(
            completedList.reduce((acc, item) => acc + item.normalizedScore, 0) /
              totalCompleted
          )
        : 0;
    const highestScore =
      totalCompleted > 0
        ? Math.max(...completedList.map((item) => item.normalizedScore))
        : 0;
    return { totalCompleted, avgScore, highestScore };
  }, [saveState.completedCases]);

  const handleRegisterPlayer = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = onboardingInput.trim();
    if (!trimmed) return;
    const formatted = formatDetectiveTitle(trimmed);
    setSaveState((prev) => ({
      ...prev,
      detectiveName: formatted
    }));
    setNameInput(formatted);
    setStage('HQ');
  };

  const startCase = (caseId: string) => {
    setSelectedCaseId(caseId);
    setInspectedHotspots([]);
    setActiveHotspot(null);
    setCurrentQuestionIndex(0);
    setAnswers({});
    setSelectedVerdictId(null);
    setLatestReport(null);
    setStage('BRIEFING');
  };

  const handleInspectHotspot = (spot: EvidenceHotspot) => {
    setActiveHotspot(spot);
    if (!inspectedHotspots.includes(spot.id)) {
      setInspectedHotspots((prev) => [...prev, spot.id]);
    }
  };

  const handleSelectAnswer = (questionId: string, option: OptionKey) => {
    if (answers[questionId]) return;
    setAnswers((prev) => ({ ...prev, [questionId]: option }));
  };

  const handleFinalizeCase = () => {
    if (!selectedVerdictId) return;
    const verdict =
      activeScene.verdictChoices.find((v) => v.id === selectedVerdictId) ||
      activeScene.verdictChoices[0];

    let rawPoints = 0;
    let maxPoints = 0;
    let correctCount = 0;

    for (const q of caseQuestions) {
      maxPoints += q.points;
      if (answers[q.questionId] === q.correctAnswer) {
        rawPoints += q.points;
        correctCount += 1;
      }
    }

    const questionRatio = maxPoints > 0 ? rawPoints / maxPoints : 0;
    const normalizedScore = Math.min(
      100,
      Math.round(questionRatio * 90 + verdict.ethicalScoreBonus)
    );

    const record: CaseAttemptRecord = {
      attemptId: `${selectedCaseId}-${Date.now()}`,
      caseId: selectedCaseId,
      caseTitle: activeCaseMeta.caseTitle,
      completedAt: new Date().toLocaleString('id-ID', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }),
      rawPoints,
      maxPoints,
      normalizedScore,
      correctCount,
      totalQuestions: caseQuestions.length,
      verdictId: verdict.id,
      verdictTitle: verdict.title,
      answers: { ...answers }
    };

    const previousBest = saveState.completedCases[selectedCaseId]?.normalizedScore ?? 0;
    const xpGain =
      normalizedScore > previousBest
        ? 60 + (normalizedScore - previousBest)
        : 25;

    setSaveState((prev) => ({
      ...prev,
      xp: prev.xp + xpGain,
      completedCases: {
        ...prev.completedCases,
        [selectedCaseId]:
          normalizedScore >= previousBest
            ? record
            : prev.completedCases[selectedCaseId]
      },
      history: [record, ...prev.history]
    }));

    const updatedCompletedCount = Object.keys({
      ...saveState.completedCases,
      [selectedCaseId]: record
    }).length;

    setLatestReport(record);
    setStage('REPORT');
    if (updatedCompletedCount === CASE_METADATA.length) {
      setShowFinaleModal(true);
    }
  };

  const handleSaveName = () => {
    const trimmed = nameInput.trim();
    if (trimmed) {
      const formatted = formatDetectiveTitle(trimmed);
      setSaveState((prev) => ({ ...prev, detectiveName: formatted }));
      setNameInput(formatted);
    }
    setEditingName(false);
  };

  const handleResetProgress = () => {
    if (window.confirm('Reset seluruh progres investigasi dan ganti pemain baru?')) {
      setSaveState(DEFAULT_SAVE);
      setOnboardingInput('');
      localStorage.removeItem(STORAGE_KEY);
      setStage('HQ');
    }
  };

  // ==================== HOME PAGE P1 ====================
  if (!showGame) {
  return <Home onStart={() => setShowGame(true)} />;
}

  // ==================== GAME TITLE SCREEN (PLAYER REGISTRATION) ====================
  if (!isRegistered) {
    const previewTitle = onboardingInput.trim()
      ? formatDetectiveTitle(onboardingInput)
      : 'Detektif [Namamu]';

    return (
      <div className="min-h-screen relative overflow-hidden bg-[#1D1A2B] text-[#F9F5EB] flex items-center justify-center p-4">
        {/* Fullscreen Atmospheric Detective Bureau Background */}
        <svg
          viewBox="0 0 1200 700"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 w-full h-full opacity-45 pointer-events-none"
        >
          <defs>
            <linearGradient id="nightSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1B1829" />
              <stop offset="100%" stopColor="#3B3557" />
            </linearGradient>
            <radialGradient id="lampHalo" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#D99B52" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#D99B52" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="1200" height="700" fill="url(#nightSky)" />
          {/* Rainy City Window */}
          <rect x="110" y="70" width="320" height="270" rx="14" fill="#324663" stroke="#7A7099" strokeWidth="5" />
          <circle cx="340" cy="140" r="34" fill="#F7D794" opacity="0.65" />
          {/* Bookshelf */}
          <rect x="780" y="60" width="310" height="440" rx="8" fill="#292338" stroke="#5A4F75" strokeWidth="4" />
          <line x1="780" y1="180" x2="1090" y2="180" stroke="#5A4F75" strokeWidth="4" />
          <line x1="780" y1="310" x2="1090" y2="310" stroke="#5A4F75" strokeWidth="4" />
          {/* Warm Lamp Glow */}
          <circle cx="600" cy="360" r="340" fill="url(#lampHalo)" />
        </svg>

        <div className="relative z-10 max-w-xl w-full bg-[#262236]/95 border-2 border-[#D99B52] rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-md space-y-6">
          <div className="text-center space-y-1.5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#D99B52]/20 border border-[#D99B52]/60 text-[#F6D59B] text-xs font-mono-dossier font-bold tracking-widest">
              <Shield className="w-3.5 h-3.5" /> THE COMMENTWISE BUREAU
            </div>
            <h1 className="font-serif-bureau text-3xl sm:text-4xl font-extrabold tracking-tight text-[#F9F5EB]">
              COMMENTWISE
            </h1>
            <p className="text-xs sm:text-sm text-[#C8BFD8]">
              2D Digital Communication Ethics Detective Adventure
            </p>
          </div>

          <div className="flex items-center gap-4 bg-[#1B1829]/80 border border-white/10 rounded-2xl p-4">
            <DetectivePortrait mood="focused" size="md" />
            <div className="space-y-1">
              <div className="text-xs font-bold text-[#D99B52]">
                {previewTitle}
              </div>
              <p className="text-xs sm:text-sm text-[#EAE4F2] leading-relaxed">
                “Selamat malam, Agen Baru. Ketik namamu di bawah untuk mencetak lencana resmi Biro sebelum memeriksa papan kasus.”
              </p>
            </div>
          </div>

          <form onSubmit={handleRegisterPlayer} className="space-y-4">
            <div>
              <label
                htmlFor="playerName"
                className="block text-xs font-bold uppercase tracking-wider text-[#D99B52] mb-1.5"
              >
                Masukkan Nama Player
              </label>
              <input
                id="playerName"
                type="text"
                autoFocus
                maxLength={26}
                value={onboardingInput}
                onChange={(e) => setOnboardingInput(e.target.value)}
                placeholder="Ketik namamu di sini..."
                className="w-full px-4 py-3.5 rounded-2xl bg-[#F9F5EB] border-2 border-[#8B7EC8] focus:border-[#D99B52] focus:outline-none text-base font-extrabold text-[#231F30] placeholder:font-normal placeholder:text-[#8E869C]"
              />
            </div>

            <div className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs">
              <span className="text-[#B8AFC9] flex items-center gap-1.5">
                <BadgeCheck className="w-4 h-4 text-[#D99B52]" />
                Gelar Detektif:
              </span>
              <span className="font-bold text-[#F6D59B]">{previewTitle}</span>
            </div>

            <button
              type="submit"
              disabled={!onboardingInput.trim()}
              className={`w-full py-3.5 rounded-2xl font-extrabold text-sm sm:text-base flex items-center justify-center gap-2 transition ${
                onboardingInput.trim()
                  ? 'bg-[#D99B52] hover:bg-[#E3A962] text-[#231F30] shadow-xl cursor-pointer'
                  : 'bg-white/10 text-white/35 cursor-not-allowed'
              }`}
            >
              Masuk ke Ruang Investigasi
              <ArrowRight className="w-5 h-5" />
            </button>
          </form>
        </div>
      </div>
    );
  }

  const currentQuestion = caseQuestions[currentQuestionIndex];
  const answeredCount = caseQuestions.filter((q) => Boolean(answers[q.questionId])).length;

  return (
    <div className="min-h-screen bg-[#1F1C2E] text-[#F9F5EB] flex flex-col">
      {/* Compact Game HUD Top Bar */}
      <header className="sticky top-0 z-40 bg-[#181524]/95 backdrop-blur-md border-b border-[#D99B52]/50 px-3 sm:px-6 py-2.5">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setStage('HQ')}
              className="w-9 h-9 rounded-xl bg-[#D99B52] text-[#231F30] flex items-center justify-center shadow cursor-pointer hover:scale-105 transition"
              title="Kembali ke Markas HQ"
            >
              <Shield className="w-5 h-5" />
            </button>
            <div>
              <div className="text-[10px] font-mono-dossier tracking-widest text-[#D99B52] uppercase">
                COMMENTWISE BUREAU • {currentRank.title}
              </div>
              <div className="text-sm sm:text-base font-extrabold text-[#F9F5EB] leading-tight">
                {saveState.detectiveName}
              </div>
            </div>
          </div>

          {/* Game HUD Pills */}
          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-xl bg-white/5 border border-white/10 text-xs">
              <span className="text-[#B8AFC9]">Kasus:</span>
              <strong className="text-[#F6D59B]">{stats.totalCompleted}/5</strong>
              <span className="text-white/20">|</span>
              <span className="text-[#B8AFC9]">Rata-rata:</span>
              <strong className="text-[#9CC5D9]">{stats.avgScore}</strong>
            </div>

            <button
              type="button"
              onClick={() => setStage('HQ')}
              className={`px-3 py-1.5 rounded-xl text-xs font-extrabold flex items-center gap-1.5 cursor-pointer transition ${
                stage === 'HQ'
                  ? 'bg-[#D99B52] text-[#231F30]'
                  : 'bg-white/10 text-[#F9F5EB] hover:bg-white/15'
              }`}
            >
              <Compass className="w-3.5 h-3.5" />
              Markas HQ
            </button>

            <button
              type="button"
              onClick={() => setStage('PROFILE')}
              className={`px-3 py-1.5 rounded-xl text-xs font-extrabold flex items-center gap-1.5 cursor-pointer transition ${
                stage === 'PROFILE'
                  ? 'bg-[#8B7EC8] text-white'
                  : 'bg-white/10 text-[#F9F5EB] hover:bg-white/15'
              }`}
            >
              <Award className="w-3.5 h-3.5 text-[#D99B52]" />
              {saveState.xp} XP
            </button>
          </div>
        </div>
      </header>

      {/* Main Widescreen Game Stage */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-3 sm:px-6 py-4 sm:py-5 flex flex-col justify-between">
        {/* ==================== STAGE 1: INTERACTIVE 2D BUREAU ROOM (HQ) ==================== */}
        {stage === 'HQ' && (
          <div className="space-y-4">
            {/* Full-Width Interactive 2D Corkboard & Detective Room Stage */}
            <div className="relative w-full h-[360px] sm:h-[420px] rounded-3xl overflow-hidden border-2 border-[#D99B52]/70 shadow-2xl bg-[#252136]">
              {/* 2D Room Illustration */}
              <svg
                viewBox="0 0 1000 440"
                preserveAspectRatio="xMidYMid slice"
                className="w-full h-full"
              >
                <defs>
                  <linearGradient id="hqWall" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#262238" />
                    <stop offset="100%" stopColor="#3B3554" />
                  </linearGradient>
                </defs>
                <rect width="1000" height="440" fill="url(#hqWall)" />

                {/* Left Rainy Night Window */}
                <rect x="36" y="34" width="140" height="210" rx="10" fill="#2E425E" stroke="#7E749E" strokeWidth="4" />
                <line x1="106" y1="34" x2="106" y2="244" stroke="#7E749E" strokeWidth="3" />
                <line x1="36" y1="138" x2="176" y2="138" stroke="#7E749E" strokeWidth="3" />
                <circle cx="136" cy="78" r="18" fill="#F7D794" opacity="0.7" />

                {/* Giant Central Corkboard (Interactive Case Map) */}
                <rect x="200" y="24" width="600" height="310" rx="16" fill="#6E4E3A" stroke="#D99B52" strokeWidth="5" />
                <rect x="216" y="40" width="568" height="278" rx="10" fill="#9A765C" />

                {/* Red Investigation Yarn Connecting All 5 Cases */}
                <polyline
                  points="332,145 512,120 668,170 595,295 405,288 332,145"
                  fill="none"
                  stroke="#E07A5F"
                  strokeWidth="3"
                  strokeDasharray="6 5"
                  opacity="0.85"
                />

                {/* Right Filing Cabinet & Desk Lamp */}
                <rect x="826" y="95" width="135" height="255" rx="8" fill="#324659" stroke="#6B8E9B" strokeWidth="3" />
                <rect x="842" y="115" width="103" height="52" rx="4" fill="#425B73" />
                <rect x="842" y="180" width="103" height="52" rx="4" fill="#425B73" />
                <rect x="842" y="245" width="103" height="52" rx="4" fill="#425B73" />

                {/* Wooden Desk Foreground */}
                <rect x="0" y="352" width="1000" height="88" fill="#4A3528" />
                <rect x="0" y="346" width="1000" height="10" fill="#D99B52" opacity="0.6" />
              </svg>

              {/* Top Banner Label inside Room */}
              <div className="absolute top-3 left-4 right-4 flex items-center justify-between pointer-events-none">
                <span className="px-3.5 py-1 rounded-full bg-[#181524]/90 border border-[#D99B52]/60 text-xs font-extrabold text-[#F6D59B] shadow">
                  PAPAN INVESTIGASI BIRO • Klik Pin Kasus di Papan
                </span>
                <span className="hidden sm:inline-block px-3 py-1 rounded-full bg-[#181524]/85 text-xs font-mono-dossier text-[#C8BFD8]">
                  Skor Tertinggi: {stats.highestScore}/100
                </span>
              </div>

              {/* 5 Interactive Case Pins Mounted on the Corkboard */}
              {CASE_METADATA.map((item, idx) => {
                const pos = CASE_PIN_POSITIONS[item.caseId] || { x: 50, y: 50 };
                const isSelected = previewCaseId === item.caseId;
                const completed = saveState.completedCases[item.caseId];

                return (
                  <button
                    key={item.caseId}
                    type="button"
                    onClick={() => setPreviewCaseId(item.caseId)}
                    style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                    className={`-translate-x-1/2 -translate-y-1/2 absolute transition-all cursor-pointer text-left w-36 sm:w-44 p-2.5 rounded-xl border-2 shadow-xl ${
                      isSelected
                        ? 'bg-[#FFFDF8] border-[#D99B52] scale-110 ring-4 ring-[#D99B52]/40 z-20'
                        : 'bg-[#F5EFE2]/95 border-[#8C6B53] hover:scale-105 z-10 opacity-95'
                    }`}
                  >
                    {/* Red Pushpin */}
                    <span className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-[#E07A5F] border-2 border-[#231F30] shadow" />
                    <div className="flex items-center justify-between gap-1 mb-0.5">
                      <span className="font-mono-dossier text-[10px] font-extrabold text-[#5D4E99]">
                        EP.0{idx + 1}
                      </span>
                      {completed ? (
                        <span className="text-[10px] font-extrabold text-[#2F6E51] bg-[#81B29A]/30 px-1.5 rounded">
                          ✓ {completed.normalizedScore}
                        </span>
                      ) : (
                        <span className="text-[10px] font-bold text-[#9C621E]">
                          BARU
                        </span>
                      )}
                    </div>
                    <div className="font-serif-bureau text-xs sm:text-sm font-extrabold text-[#231F30] leading-tight truncate">
                      {item.caseTitle}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Bottom Visual Novel Dialogue Box Showing Selected Case Dossier */}
            <VisualNovelDialogue
              speakerName={saveState.detectiveName}
              mood={previewScene.detectiveMood}
              subTag={`${previewCaseMeta.caseId} • ${previewScene.locationLabel}`}
              text={`${previewCaseMeta.caseTitle}: ${previewScene.shortHook}`}
              actionButton={
                <div className="flex flex-wrap items-center justify-between gap-3 w-full">
                  <div className="flex items-center gap-1.5 overflow-x-auto">
                    {CASE_METADATA.map((c, idx) => (
                      <button
                        key={c.caseId}
                        type="button"
                        onClick={() => setPreviewCaseId(c.caseId)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer transition ${
                          previewCaseId === c.caseId
                            ? 'bg-[#8B7EC8] text-white'
                            : 'bg-white/10 text-[#C8BFD8] hover:bg-white/20'
                        }`}
                      >
                        Kasus {idx + 1}
                      </button>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {stats.totalCompleted === CASE_METADATA.length && (
                      <button
                        type="button"
                        onClick={() => setShowFinaleModal(true)}
                        className="px-4 py-2.5 rounded-xl bg-[#8B7EC8] hover:bg-[#9C8FD9] text-white font-extrabold text-xs sm:text-sm flex items-center gap-1.5 shadow-lg cursor-pointer transition"
                      >
                        <Award className="w-4 h-4 text-[#F6D59B]" />
                        Sertifikat Kelulusan
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => startCase(previewCaseId)}
                      className="px-5 py-2.5 rounded-xl bg-[#D99B52] hover:bg-[#E5AA63] text-[#231F30] font-extrabold text-xs sm:text-sm flex items-center gap-2 shadow-lg cursor-pointer transition"
                    >
                      <FolderOpen className="w-4 h-4" />
                      {saveState.completedCases[previewCaseId]
                        ? 'Selidiki Ulang Kasus Ini'
                        : 'Terjun ke TKP Sekarang'}
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              }
            />
          </div>
        )}

        {/* ==================== STAGE 2: CASE BRIEFING ==================== */}
        {stage === 'BRIEFING' && (
          <div className="space-y-4 max-w-4xl mx-auto w-full">
            <button
              type="button"
              onClick={() => setStage('HQ')}
              className="text-xs font-bold text-[#C8BFD8] hover:text-white flex items-center gap-1.5 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" /> Kembali ke Papan Kasus HQ
            </button>

            <div className="bg-[#FFFDF8] text-[#2C2836] border-2 border-[#D99B52] rounded-3xl p-5 sm:p-7 shadow-2xl space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5DEC9] pb-3">
                <div>
                  <span className="font-mono-dossier text-xs font-extrabold text-[#8B7EC8]">
                    BERKAS OPERASI • {activeCaseMeta.caseId}
                  </span>
                  <h2 className="font-serif-bureau text-2xl sm:text-3xl font-extrabold text-[#231F30]">
                    {activeCaseMeta.caseTitle}
                  </h2>
                </div>
                <span className="px-3 py-1 rounded-xl bg-[#262235] text-[#F6D59B] text-xs font-bold flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#D99B52]" />
                  {activeScene.locationLabel}
                </span>
              </div>

              {activeScene.sensitiveCrisis && (
                <div className="bg-[#FDF1ED] border-l-4 border-[#E07A5F] rounded-r-2xl p-3.5 flex items-start gap-3">
                  <HeartHandshake className="w-5 h-5 text-[#C85A3B] shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm text-[#5E3226]">
                    <strong>Catatan Empati:</strong> Kasus ini membahas dampak fatal perundungan siber (cyberbullying) pada remaja agar kita mampu mengenali tanda bahaya dan melindungi sesama.
                  </p>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="bg-[#F5EFE2] rounded-2xl p-4">
                  <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#8A5A1E] mb-1">
                    Ringkasan Insiden
                  </div>
                  <p className="text-sm text-[#2C2836] leading-relaxed">
                    {activeCaseMeta.caseBrief}
                  </p>
                </div>
                <div className="bg-[#EBF2F7] rounded-2xl p-4">
                  <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#3B5B66] mb-1">
                    Target Investigasi
                  </div>
                  <p className="text-sm text-[#2C2836] leading-relaxed">
                    {activeCaseMeta.learningFocus}
                  </p>
                </div>
              </div>
            </div>

            <VisualNovelDialogue
              speakerName={saveState.detectiveName}
              mood={activeScene.detectiveMood}
              subTag="BRIEFING SELESAI"
              text="Berkas sudah kupelajari. Ayo masuk ke TKP dan periksa seluruh barang bukti secara langsung!"
              actionButton={
                <button
                  type="button"
                  onClick={() => setStage('EVIDENCE')}
                  className="px-6 py-2.5 rounded-xl bg-[#D99B52] hover:bg-[#E5AA63] text-[#231F30] font-extrabold text-sm flex items-center gap-2 shadow-lg cursor-pointer"
                >
                  Masuk ke TKP
                  <ArrowRight className="w-4 h-4" />
                </button>
              }
            />
          </div>
        )}

        {/* ==================== STAGE 3: COLLECT EVIDENCE ==================== */}
        {stage === 'EVIDENCE' && (
          <div className="space-y-4">
            <InteractiveCrimeScene
              caseId={selectedCaseId}
              hotspots={activeScene.hotspots}
              inspectedIds={inspectedHotspots}
              activeHotspot={activeHotspot}
              onSelectHotspot={handleInspectHotspot}
            />

            <VisualNovelDialogue
              speakerName={saveState.detectiveName}
              mood={activeScene.detectiveMood}
              subTag={`TKP • BUKTI TERKUMPUL ${inspectedHotspots.length}/${activeScene.hotspots.length}`}
              text={activeScene.detectiveBubble}
              actionButton={
                <button
                  type="button"
                  disabled={inspectedHotspots.length < activeScene.hotspots.length}
                  onClick={() => setStage('ANALYZE')}
                  className={`px-5 py-2.5 rounded-xl font-extrabold text-xs sm:text-sm flex items-center gap-2 transition ${
                    inspectedHotspots.length >= activeScene.hotspots.length
                      ? 'bg-[#D99B52] hover:bg-[#E5AA63] text-[#231F30] shadow-lg cursor-pointer'
                      : 'bg-white/10 text-white/40 cursor-not-allowed'
                  }`}
                >
                  {inspectedHotspots.length < activeScene.hotspots.length ? (
                    <>
                      <Lock className="w-4 h-4" />
                      Klik Semua Pin Bukti ({inspectedHotspots.length}/{activeScene.hotspots.length})
                    </>
                  ) : (
                    <>
                      Analisis Semua Bukti
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              }
            />
          </div>
        )}

        {/* ==================== STAGE 4: ANALYZE EVIDENCE ==================== */}
        {stage === 'ANALYZE' && currentQuestion && (
          <div className="space-y-4 max-w-4xl mx-auto w-full">
            {/* Compact HUD Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 bg-[#262235] border border-[#D99B52]/40 rounded-2xl px-4 py-2.5">
              <div className="flex items-center gap-2">
                <Search className="w-4 h-4 text-[#D99B52]" />
                <span className="text-xs sm:text-sm font-extrabold">
                  Bukti #{currentQuestionIndex + 1} dari {caseQuestions.length}
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                {caseQuestions.map((q, i) => {
                  const ans = answers[q.questionId];
                  const isCorrect = ans && ans === q.correctAnswer;
                  return (
                    <button
                      key={q.questionId}
                      type="button"
                      onClick={() => setCurrentQuestionIndex(i)}
                      className={`w-7 h-2.5 rounded-full transition cursor-pointer ${
                        i === currentQuestionIndex
                          ? 'bg-[#D99B52] scale-110'
                          : !ans
                          ? 'bg-white/20'
                          : isCorrect
                          ? 'bg-[#659B82]'
                          : 'bg-[#E07A5F]'
                      }`}
                    />
                  );
                })}
              </div>

              <span className="text-xs font-mono-dossier text-[#C8BFD8]">
                {currentQuestion.difficulty} • {currentQuestion.points} Poin
              </span>
            </div>

            {/* Evidence File Card */}
            <div className="bg-[#FFFDF8] text-[#2C2836] border-2 border-[#C8BFD8] rounded-3xl p-5 sm:p-6 shadow-2xl space-y-4">
              <div className="bg-[#F4EFE4] border-l-4 border-[#D99B52] px-4 py-3 rounded-r-2xl">
                <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#8B7EC8] mb-0.5">
                  Transkrip Bukti • {currentQuestion.category}
                </div>
                <p className="text-sm sm:text-base font-semibold text-[#231F30] leading-relaxed">
                  {currentQuestion.scenario_evidence}
                </p>
              </div>

              <h3 className="text-base sm:text-lg font-extrabold text-[#231F30]">
                {currentQuestion.question}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {(['A', 'B', 'C', 'D'] as OptionKey[]).map((optKey) => {
                  const optionText = currentQuestion[`option${optKey}`];
                  const selected = answers[currentQuestion.questionId];
                  const isThisSelected = selected === optKey;
                  const isCorrectOption = currentQuestion.correctAnswer === optKey;

                  let cardStyle =
                    'bg-[#F7F3EA] border-[#DCD4C6] hover:border-[#8B7EC8] text-[#2C2836]';
                  if (selected) {
                    if (isCorrectOption) {
                      cardStyle =
                        'bg-[#E6F4EC] border-[#5B9A7D] text-[#1E4735] font-bold';
                    } else if (isThisSelected) {
                      cardStyle =
                        'bg-[#FCEAE6] border-[#E07A5F] text-[#6B2718]';
                    } else {
                      cardStyle = 'bg-[#F5F2EB] border-[#E5DFD3] text-[#8A8296] opacity-70';
                    }
                  }

                  return (
                    <button
                      key={optKey}
                      type="button"
                      disabled={Boolean(selected)}
                      onClick={() => handleSelectAnswer(currentQuestion.questionId, optKey)}
                      className={`text-left p-3.5 rounded-2xl border-2 transition flex items-start gap-2.5 ${cardStyle} ${
                        !selected ? 'cursor-pointer' : 'cursor-default'
                      }`}
                    >
                      <span className="w-6 h-6 rounded-lg bg-[#262235] text-[#F9F5EB] flex items-center justify-center font-extrabold text-xs shrink-0 mt-0.5">
                        {optKey}
                      </span>
                      <span className="text-xs sm:text-sm leading-snug flex-1">
                        {optionText}
                      </span>
                      {selected && isCorrectOption && (
                        <CheckCircle2 className="w-4 h-4 text-[#3F8263] shrink-0 mt-0.5" />
                      )}
                      {selected && isThisSelected && !isCorrectOption && (
                        <XCircle className="w-4 h-4 text-[#C85A3B] shrink-0 mt-0.5" />
                      )}
                    </button>
                  );
                })}
              </div>

              {answers[currentQuestion.questionId] && (
                <div className="bg-[#EEF3F7] border border-[#9BB5C4] rounded-2xl p-3.5 space-y-1">
                  <div className="text-xs font-extrabold text-[#2C4A59]">
                    {
                      currentQuestion[
                        `feedback${answers[currentQuestion.questionId]}` as keyof typeof currentQuestion
                      ]
                    }
                  </div>
                  <p className="text-xs text-[#495464] leading-relaxed">
                    {currentQuestion.explanation}
                  </p>
                </div>
              )}

              <div className="flex items-center justify-between pt-1">
                <button
                  type="button"
                  disabled={currentQuestionIndex === 0}
                  onClick={() => setCurrentQuestionIndex((i) => Math.max(0, i - 1))}
                  className="px-3.5 py-2 rounded-xl text-xs font-bold text-[#575066] disabled:opacity-35 hover:bg-[#F0EAE0] cursor-pointer"
                >
                  ← Sebelumnya
                </button>

                {currentQuestionIndex < caseQuestions.length - 1 ? (
                  <button
                    type="button"
                    disabled={!answers[currentQuestion.questionId]}
                    onClick={() => setCurrentQuestionIndex((i) => i + 1)}
                    className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold flex items-center gap-1.5 transition ${
                      answers[currentQuestion.questionId]
                        ? 'bg-[#262235] text-[#F9F5EB] hover:bg-[#3B3552] cursor-pointer'
                        : 'bg-[#DDD6C7] text-[#8C8478] cursor-not-allowed'
                    }`}
                  >
                    Bukti Selanjutnya
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={answeredCount < caseQuestions.length}
                    onClick={() => setStage('DECISION')}
                    className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold flex items-center gap-1.5 transition ${
                      answeredCount >= caseQuestions.length
                        ? 'bg-[#D99B52] text-[#231F30] hover:bg-[#E5AA63] shadow cursor-pointer'
                        : 'bg-[#DDD6C7] text-[#8C8478] cursor-not-allowed'
                    }`}
                  >
                    Ambil Keputusan Akhir
                    <Scale className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ==================== STAGE 5: MAKE YOUR DECISION ==================== */}
        {stage === 'DECISION' && (
          <div className="space-y-4 max-w-4xl mx-auto w-full">
            <div className="bg-[#FFFDF8] text-[#2C2836] border-2 border-[#D99B52] rounded-3xl p-5 sm:p-7 shadow-2xl space-y-4">
              <div className="flex items-center gap-2 text-[#4E4376] font-extrabold text-sm">
                <Scale className="w-5 h-5 text-[#D99B52]" />
                Tentukan Langkah Penanganan ({activeCaseMeta.caseId})
              </div>

              <div className="space-y-2.5">
                {activeScene.verdictChoices.map((choice) => {
                  const isSelected = selectedVerdictId === choice.id;
                  return (
                    <button
                      key={choice.id}
                      type="button"
                      onClick={() => setSelectedVerdictId(choice.id)}
                      className={`w-full text-left p-4 rounded-2xl border-2 transition cursor-pointer ${
                        isSelected
                          ? 'bg-[#EFEAF8] border-[#8B7EC8] shadow-sm'
                          : 'bg-[#FAF7F0] border-[#DCD4C6] hover:border-[#8B7EC8]/60'
                      }`}
                    >
                      <div className="font-extrabold text-sm sm:text-base text-[#231F30] mb-0.5">
                        {choice.title}
                      </div>
                      <p className="text-xs sm:text-sm text-[#575066]">
                        {choice.shortDesc}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            <VisualNovelDialogue
              speakerName={saveState.detectiveName}
              mood="determined"
              subTag="KEPUTUSAN AKHIR"
              text="Setiap keputusan membawa dampak bagi ruang digital. Pilih langkah yang paling aman dan adil."
              actionButton={
                <button
                  type="button"
                  disabled={!selectedVerdictId}
                  onClick={handleFinalizeCase}
                  className={`px-6 py-2.5 rounded-xl font-extrabold text-xs sm:text-sm flex items-center gap-2 transition ${
                    selectedVerdictId
                      ? 'bg-[#D99B52] hover:bg-[#E5AA63] text-[#231F30] shadow-lg cursor-pointer'
                      : 'bg-white/10 text-white/40 cursor-not-allowed'
                  }`}
                >
                  Terbitkan Laporan Kasus
                  <FileCheck2 className="w-4 h-4" />
                </button>
              }
            />
          </div>
        )}

        {/* ==================== STAGE 6: CASE REPORT ==================== */}
        {stage === 'REPORT' && latestReport && (
          <div className="space-y-4 max-w-4xl mx-auto w-full">
            <div className="bg-[#FFFDF8] text-[#2C2836] border-2 border-[#D99B52] rounded-3xl p-5 sm:p-7 shadow-2xl space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#EDE7DA] pb-4">
                <div>
                  <span className="font-mono-dossier text-xs font-bold uppercase text-[#8B7EC8]">
                    LAPORAN RESMI BIRO • {latestReport.caseId}
                  </span>
                  <h2 className="font-serif-bureau text-2xl sm:text-3xl font-extrabold text-[#231F30]">
                    {latestReport.caseTitle}
                  </h2>
                  <p className="text-xs text-[#7A7189] mt-0.5">
                    Penyidik: {saveState.detectiveName} • {latestReport.completedAt}
                  </p>
                </div>

                <div className="px-5 py-2.5 rounded-2xl bg-[#262235] text-[#F9F5EB] text-center border-2 border-[#D99B52]">
                  <div className="text-[10px] uppercase tracking-widest text-[#D99B52] font-bold">
                    SKOR KASUS
                  </div>
                  <div className="text-3xl font-extrabold">
                    {latestReport.normalizedScore}
                    <span className="text-sm font-normal text-[#C8BFD8]">/100</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="bg-[#F6F1E6] p-3 rounded-2xl">
                  <div className="text-xs text-[#6E667A]">Analisis Benar</div>
                  <div className="text-lg font-extrabold text-[#231F30]">
                    {latestReport.correctCount}/{latestReport.totalQuestions}
                  </div>
                </div>
                <div className="bg-[#EEF3F7] p-3 rounded-2xl">
                  <div className="text-xs text-[#6E667A]">Poin Bobot</div>
                  <div className="text-lg font-extrabold text-[#3B5B66]">
                    {latestReport.rawPoints}/{latestReport.maxPoints}
                  </div>
                </div>
                <div className="bg-[#EFEAF8] p-3 rounded-2xl">
                  <div className="text-xs text-[#6E667A]">Predikat</div>
                  <div className="text-lg font-extrabold text-[#5D4E99]">
                    {latestReport.normalizedScore >= 85
                      ? 'S-Rank'
                      : latestReport.normalizedScore >= 70
                      ? 'A-Rank'
                      : 'B-Rank'}
                  </div>
                </div>
              </div>

              <div className="bg-[#F4EFE4] rounded-2xl p-3.5 border-l-4 border-[#8B7EC8]">
                <div className="text-xs font-extrabold text-[#4E4376] mb-0.5">
                  Keputusan: {latestReport.verdictTitle}
                </div>
                <p className="text-xs sm:text-sm text-[#2C2836]">
                  {
                    activeScene.verdictChoices.find(
                      (v) => v.id === latestReport.verdictId
                    )?.outcomeNote
                  }
                </p>
              </div>

              {activeScene.sensitiveCrisis && (
                <div className="bg-[#FDF1ED] border-2 border-[#E07A5F]/60 rounded-2xl p-4 space-y-1">
                  <div className="flex items-center gap-2 font-extrabold text-xs sm:text-sm text-[#8F351E]">
                    <HeartHandshake className="w-4 h-4 text-[#C85A3B]" />
                    Kartu Kepedulian & Bantuan Krisis
                  </div>
                  <p className="text-xs text-[#4A251B] leading-relaxed">
                    Kata-kata di layar berdampak nyata bagi manusia di baliknya. Jika kamu atau temanmu mengalami perundungan siber atau tekanan berat, segera bicaralah dengan orang dewasa tepercaya, konselor sekolah/kampus, atau layanan konseling terdekat.
                  </p>
                </div>
              )}

              <div className="space-y-2 max-h-52 overflow-y-auto pr-1">
                {caseQuestions.map((q, idx) => {
                  const userAns = latestReport.answers[q.questionId];
                  const isRight = userAns === q.correctAnswer;
                  return (
                    <div
                      key={q.questionId}
                      className="p-3 rounded-xl bg-[#FAF7F0] border border-[#E3DDD0] flex items-start justify-between gap-3"
                    >
                      <div>
                        <div className="text-xs font-bold text-[#4E4376]">
                          Bukti #{idx + 1} ({q.questionId}) • Jawabanmu: {userAns} | Kunci: {q.correctAnswer}
                        </div>
                        <p className="text-xs text-[#4F485E]">{q.explanation}</p>
                      </div>
                      {isRight ? (
                        <CheckCircle2 className="w-4 h-4 text-[#498C6D] shrink-0" />
                      ) : (
                        <XCircle className="w-4 h-4 text-[#C85A3B] shrink-0" />
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => startCase(selectedCaseId)}
                  className="px-4 py-2 rounded-xl border-2 border-[#262235] text-[#262235] text-xs sm:text-sm font-extrabold flex items-center gap-1.5 hover:bg-[#F0EAE0] cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  Ulangi Kasus
                </button>

                <button
                  type="button"
                  onClick={() => setStage('HQ')}
                  className="px-6 py-2.5 rounded-xl bg-[#D99B52] hover:bg-[#E5AA63] text-[#231F30] text-xs sm:text-sm font-extrabold flex items-center gap-1.5 shadow cursor-pointer"
                >
                  Kembali ke Papan Kasus HQ
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ==================== STAGE 7: DETECTIVE PROFILE ==================== */}
        {stage === 'PROFILE' && (
          <div className="space-y-4 max-w-4xl mx-auto w-full">
            <button
              type="button"
              onClick={() => setStage('HQ')}
              className="text-xs font-bold text-[#C8BFD8] hover:text-white flex items-center gap-1 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" /> Kembali ke Markas HQ
            </button>

            <div className="bg-[#262235] border-2 border-[#D99B52] rounded-3xl p-5 sm:p-6 shadow-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <DetectivePortrait mood="focused" size="md" />
                <div className="space-y-1">
                  <div className="text-[11px] font-mono-dossier text-[#D99B52] uppercase tracking-widest">
                    BUREAU ID CARD
                  </div>

                  {editingName ? (
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={nameInput}
                        onChange={(e) => setNameInput(e.target.value)}
                        className="px-3 py-1 rounded-xl bg-white/15 border border-[#D99B52] text-white text-sm font-bold focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={handleSaveName}
                        className="px-3 py-1 rounded-xl bg-[#D99B52] text-[#231F30] text-xs font-extrabold cursor-pointer"
                      >
                        Simpan
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2.5">
                      <h2 className="font-serif-bureau text-xl sm:text-2xl font-extrabold">
                        {saveState.detectiveName}
                      </h2>
                      <button
                        type="button"
                        onClick={() => {
                          setNameInput(saveState.detectiveName);
                          setEditingName(true);
                        }}
                        className="text-xs underline text-[#C8BFD8] hover:text-white cursor-pointer"
                      >
                        Ubah
                      </button>
                    </div>
                  )}

                  <div className="text-xs text-[#9CC5D9] font-bold">
                    {currentRank.title} • {saveState.xp} XP
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2.5 w-full sm:w-auto text-center">
                <div className="bg-white/10 px-3.5 py-2.5 rounded-2xl">
                  <div className="text-[10px] text-[#C8BFD8]">Tuntas</div>
                  <div className="text-lg font-extrabold text-[#F6D59B]">
                    {stats.totalCompleted}/5
                  </div>
                </div>
                <div className="bg-white/10 px-3.5 py-2.5 rounded-2xl">
                  <div className="text-[10px] text-[#C8BFD8]">Rata-Rata</div>
                  <div className="text-lg font-extrabold text-[#9CC5D9]">
                    {stats.avgScore}
                  </div>
                </div>
                <div className="bg-white/10 px-3.5 py-2.5 rounded-2xl">
                  <div className="text-[10px] text-[#C8BFD8]">Tertinggi</div>
                  <div className="text-lg font-extrabold text-[#A8D5BA]">
                    {stats.highestScore}
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[#FFFDF8] text-[#2C2836] border-2 border-[#C8BFD8] rounded-3xl p-5 space-y-3">
              <h3 className="font-serif-bureau text-base font-extrabold flex items-center gap-2">
                <Award className="w-5 h-5 text-[#D99B52]" />
                Lencana Kehormatan Biro
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {RANK_TIERS.map((tier) => {
                  const unlocked = saveState.xp >= tier.minXp;
                  return (
                    <div
                      key={tier.title}
                      className={`p-3 rounded-2xl border-2 flex items-center gap-3 ${
                        unlocked
                          ? 'bg-[#F6F1E6] border-[#D99B52]'
                          : 'bg-[#F3EFE8] border-[#E0D9CC] opacity-55'
                      }`}
                    >
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                          unlocked
                            ? 'bg-[#D99B52] text-[#231F30]'
                            : 'bg-[#D5CEC2] text-[#7D766B]'
                        }`}
                      >
                        <Sparkles className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs sm:text-sm font-extrabold text-[#231F30]">
                          {tier.badge}
                        </div>
                        <div className="text-[11px] text-[#6B637A]">
                          {tier.minXp} XP • {tier.title}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-[#FFFDF8] text-[#2C2836] border-2 border-[#C8BFD8] rounded-3xl p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-serif-bureau text-base font-extrabold">
                  Riwayat Investigasi ({saveState.history.length})
                </h3>
                <button
                  type="button"
                  onClick={handleResetProgress}
                  className="text-xs font-extrabold text-[#C85A3B] hover:underline cursor-pointer"
                >
                  Reset Progres & Ganti Player
                </button>
              </div>

              {saveState.history.length === 0 ? (
                <p className="text-xs sm:text-sm text-[#7A7189]">
                  Belum ada catatan investigasi. Pilih pin kasus di Papan Investigasi HQ!
                </p>
              ) : (
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {saveState.history.map((rec) => (
                    <div
                      key={rec.attemptId}
                      className="p-3 rounded-xl bg-[#FAF7F0] border border-[#E3DDD0] flex items-center justify-between gap-2"
                    >
                      <div>
                        <div className="text-xs sm:text-sm font-extrabold text-[#231F30]">
                          {rec.caseId}: {rec.caseTitle}
                        </div>
                        <div className="text-[11px] text-[#7A7189]">
                          {rec.completedAt} • {rec.correctCount}/{rec.totalQuestions} Benar
                        </div>
                      </div>
                      <span className="px-3 py-1 rounded-xl bg-[#262235] text-[#F6D59B] text-xs font-extrabold">
                        Skor {rec.normalizedScore}/100
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      {/* ==================== GRAND FINALE CERTIFICATE MODAL ==================== */}
      {showFinaleModal && (
        <div className="fixed inset-0 z-50 bg-[#14111F]/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="max-w-xl w-full bg-[#FFFDF8] text-[#231F30] border-4 border-[#D99B52] rounded-3xl p-6 sm:p-8 shadow-2xl text-center space-y-5 relative">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-[#262235] text-[#D99B52] border-2 border-[#D99B52] flex items-center justify-center shadow-lg">
              <Award className="w-9 h-9" />
            </div>

            <div className="space-y-1">
              <div className="text-[11px] font-mono-dossier font-extrabold tracking-[0.22em] uppercase text-[#8B7EC8]">
                THE COMMENTWISE BUREAU • GRAND FINALE
              </div>
              <h2 className="font-serif-bureau text-2xl sm:text-3xl font-extrabold text-[#231F30]">
                SELAMAT, {saveState.detectiveName.toUpperCase()}!
              </h2>
              <p className="text-xs sm:text-sm text-[#575066]">
                Seluruh 5 berkas kasus etika komunikasi digital telah berhasil dituntaskan.
              </p>
            </div>

            <div className="bg-[#F5EFE2] border-2 border-dashed border-[#D99B52] rounded-2xl p-4 space-y-2">
              <div className="text-xs font-bold uppercase text-[#8A5A1E]">
                Pangkat Akhir Resmi
              </div>
              <div className="font-serif-bureau text-xl font-extrabold text-[#262235]">
                {currentRank.title}
              </div>
              <div className="flex justify-center gap-4 pt-1 text-xs font-bold text-[#4E4376]">
                <span>Kasus: {stats.totalCompleted}/5</span>
                <span>•</span>
                <span>Rata-rata Skor: {stats.avgScore}/100</span>
                <span>•</span>
                <span>Total XP: {saveState.xp}</span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[#4F485E] leading-relaxed">
              “Kamu telah membuktikan ketelitian dalam memilah kritik konstruktif, menahan eskalasi emosi, menjaga privasi digital, dan melindungi ruang komentar dari perundungan.”
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowFinaleModal(false)}
                className="px-5 py-2.5 rounded-xl bg-[#262235] hover:bg-[#3B3552] text-[#F9F5EB] text-xs sm:text-sm font-extrabold cursor-pointer"
              >
                Tutup & Jelajahi Markas
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowFinaleModal(false);
                  handleResetProgress();
                }}
                className="px-4 py-2.5 rounded-xl border-2 border-[#C85A3B] text-[#C85A3B] hover:bg-[#FDF1ED] text-xs sm:text-sm font-extrabold cursor-pointer"
              >
                Main Baru (Ganti Player)
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;