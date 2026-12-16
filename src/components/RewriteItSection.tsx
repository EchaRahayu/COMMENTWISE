import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpenCheck,
  Check,
  CheckCircle2,
  Copy,
  Info,
  Lightbulb,
  PenLine,
  RefreshCw,
  SearchCheck,
  Sparkles,
} from 'lucide-react';
import { REWRITE_EXAMPLES, REWRITE_TOPICS } from '../data/commentDataset';
import {
  CommentAnalysisResult,
  RewriteTone,
  RewriteTopic,
  RuleRewriteResult,
} from '../types/comment';
import {
  analyzeComment,
  rewriteCommentRuleBased,
} from '../utils/commentAnalyzer';

interface RewriteItSectionProps {
  externalDraft?: string;
  externalTrigger?: number;
  onSendToCheck: (commentText: string) => void;
}

const TONE_OPTIONS: { id: RewriteTone; label: string; desc: string }[] = [
  {
    id: 'empatik',
    label: 'Santun & Empatik',
    desc: 'Hangat dan menjaga perasaan penerima',
  },
  {
    id: 'konstruktif',
    label: 'Kritik Konstruktif',
    desc: 'Fokus pada saran perbaikan konkret',
  },
  {
    id: 'netral',
    label: 'Netral & Diskusif',
    desc: 'Tenang, objektif, dan membuka dialog',
  },
];

export default function RewriteItSection({
  externalDraft,
  externalTrigger,
  onSendToCheck,
}: RewriteItSectionProps) {
  const [activeTab, setActiveTab] = useState<'interactive' | 'examples'>('interactive');
  const [draft, setDraft] = useState('Pendapat kamu tidak masuk akal!');
  const [selectedTone, setSelectedTone] = useState<RewriteTone>('empatik');
  const [rewriteResult, setRewriteResult] = useState<RuleRewriteResult>(() =>
    rewriteCommentRuleBased('Pendapat kamu tidak masuk akal!')
  );
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Latihan menulis versi perbaikan sendiri
  const [userPractice, setUserPractice] = useState('');
  const [practiceEval, setPracticeEval] = useState<CommentAnalysisResult | null>(null);

  // Filter contoh dataset
  const [selectedTopic, setSelectedTopic] = useState<'Semua' | RewriteTopic>('Semua');
  const [showAltMap, setShowAltMap] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (externalDraft && externalTrigger) {
      setActiveTab('interactive');
      setDraft(externalDraft);
      setRewriteResult(rewriteCommentRuleBased(externalDraft));
      setUserPractice('');
      setPracticeEval(null);
    }
  }, [externalDraft, externalTrigger]);

  const filteredExamples = useMemo(() => {
    if (selectedTopic === 'Semua') return REWRITE_EXAMPLES;
    return REWRITE_EXAMPLES.filter((item) => item.topic === selectedTopic);
  }, [selectedTopic]);

  const handleGenerateRewrite = () => {
    const trimmed = draft.trim();
    if (!trimmed) return;
    setRewriteResult(rewriteCommentRuleBased(trimmed));
    setPracticeEval(null);
  };

  const handleEvaluatePractice = () => {
    const trimmed = userPractice.trim();
    if (!trimmed) return;
    setPracticeEval(analyzeComment(trimmed));
  };

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Abaikan jika browser membatasi clipboard
    }
  };

  const currentImprovedText = rewriteResult.rewritten[selectedTone];
  const scoreDelta = practiceEval
    ? practiceEval.ethicsScore - rewriteResult.analysis.ethicsScore
    : 0;

  return (
    <section id="rewrite" className="bg-white px-6 py-20 md:px-12">
      <div className="mx-auto max-w-7xl">
        {/* Header & Mode Switcher */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-widest text-[#B77D60]">
              Rewrite It
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-[#294B45] md:text-4xl">
              Say It in a Better Way.
            </h2>

            <p className="mt-4 leading-8 text-[#68746C]">
              Belajar menyampaikan kritik, pendapat, dan perasaan dengan kalimat
              yang lebih santun tanpa menghilangkan maksud aslinya. Coba ubah
              komentarmu sendiri atau pelajari kumpulan contoh perbaikannya.
            </p>
          </div>

          <div className="inline-flex rounded-full border border-[#EBD9CE] bg-[#F7F5ED] p-1.5 self-start md:self-auto">
            <button
              type="button"
              onClick={() => setActiveTab('interactive')}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-xs font-extrabold transition sm:text-sm ${
                activeTab === 'interactive'
                  ? 'bg-[#294B45] text-white shadow-sm'
                  : 'text-[#52635A] hover:text-[#294B45]'
              }`}
            >
              <RefreshCw className="h-4 w-4" />
              Ubah Komentarmu
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('examples')}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-xs font-extrabold transition sm:text-sm ${
                activeTab === 'examples'
                  ? 'bg-[#294B45] text-white shadow-sm'
                  : 'text-[#52635A] hover:text-[#294B45]'
              }`}
            >
              <BookOpenCheck className="h-4 w-4" />
              Contoh Perbaikan ({REWRITE_EXAMPLES.length})
            </button>
          </div>
        </div>

        {/* ==================== TAB 1: INTERACTIVE REWRITE TOOL ==================== */}
        {activeTab === 'interactive' && (
          <div className="mt-12 space-y-8">
            <div className="grid items-start gap-8 lg:grid-cols-2">
              {/* Left: Input & Tone Selector */}
              <div className="rounded-[2rem] border border-[#EBD9CE] bg-[#FAFAF6] p-6 sm:p-8">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-[#F5E8DE] p-3 text-[#B77D60]">
                    <PenLine size={22} />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-[#294B45]">
                      Masukkan Komentar Awal
                    </h3>
                    <p className="text-xs text-[#849087]">
                      Tulis kalimat yang ingin kamu perhalus penyampaiannya
                    </p>
                  </div>
                </div>

                <textarea
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  rows={4}
                  placeholder="Contoh: Pendapat kamu tidak masuk akal!"
                  className="mt-5 w-full resize-none rounded-2xl border border-[#DCE4D9] bg-white p-4 text-sm leading-7 text-[#343B38] outline-none transition placeholder:text-[#A2ACA3] focus:border-[#B77D60] focus:ring-2 focus:ring-[#F5E8DE]"
                />

                {/* Tone Selector */}
                <div className="mt-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#68746C]">
                    Pilih Gaya Perbaikan:
                  </p>
                  <div className="mt-2.5 grid gap-2.5 sm:grid-cols-3">
                    {TONE_OPTIONS.map((tone) => {
                      const active = selectedTone === tone.id;
                      return (
                        <button
                          key={tone.id}
                          type="button"
                          onClick={() => setSelectedTone(tone.id)}
                          className={`cursor-pointer rounded-2xl border p-3 text-left transition ${
                            active
                              ? 'border-[#294B45] bg-[#E5EDE2]/70'
                              : 'border-[#DCE4D9] bg-white hover:border-[#8BA58A]'
                          }`}
                        >
                          <p className="text-xs font-extrabold text-[#294B45]">
                            {tone.label}
                          </p>
                          <p className="mt-1 text-[11px] leading-4 text-[#68746C]">
                            {tone.desc}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleGenerateRewrite}
                    disabled={!draft.trim()}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#294B45] px-7 py-3.5 text-sm font-bold text-white transition hover:bg-[#3C655B] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <RefreshCw size={16} /> Hasilkan Perbaikan
                  </button>

                  <button
                    type="button"
                    onClick={() => onSendToCheck(draft)}
                    disabled={!draft.trim()}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#DCE4D9] bg-white px-5 py-3.5 text-xs font-bold text-[#42634F] transition hover:bg-[#E5EDE2] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <SearchCheck size={15} /> Cek di Comment Check
                  </button>
                </div>

                {/* Explanation Box: Why it needs improvement */}
                <div className="mt-6 rounded-2xl border border-[#EBD9CE] bg-white p-5">
                  <h4 className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#B77D60]">
                    <Info className="h-4 w-4" />
                    {rewriteResult.needsRewrite
                      ? 'Mengapa Komentar Awal Perlu Diperbaiki?'
                      : 'Status Komentar Awal'}
                  </h4>
                  <ul className="mt-3 space-y-2 text-xs leading-6 text-[#52635A]">
                    {rewriteResult.analysis.whyNeedsImprovement
                      .slice(0, 3)
                      .map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B77D60]" />
                          <span>{item}</span>
                        </li>
                      ))}
                  </ul>
                </div>
              </div>

              {/* Right: Original -> Improved Comparison Card (P1 signature style) */}
              <div className="rounded-[2rem] bg-[#F7F5ED] p-6 sm:p-8 border border-[#E3E8DF]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#849087]">
                    Original Comment
                  </p>
                  <span className="rounded-full bg-white px-3 py-1 text-[11px] font-bold text-[#68746C] border border-[#DCE4D9]">
                    {rewriteResult.analysis.categoryName} • Skor{' '}
                    {rewriteResult.analysis.ethicsScore}/100
                  </span>
                </div>

                <div className="mt-3 rounded-2xl border border-[#EBD9CE] bg-white p-4 text-sm leading-7 text-[#68746C]">
                  &ldquo;{rewriteResult.original}&rdquo;
                </div>

                <div className="my-5 flex items-center justify-center gap-3 text-[#B77D60]">
                  <span className="h-px flex-1 bg-[#E5DCD0]" />
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F5E8DE] text-[#B77D60]">
                    <RefreshCw size={20} />
                  </div>
                  <span className="h-px flex-1 bg-[#E5DCD0]" />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#42634F]">
                    Improved Comment (
                    {TONE_OPTIONS.find((t) => t.id === selectedTone)?.label})
                  </p>
                  <button
                    type="button"
                    onClick={() => handleCopy('interactive-main', currentImprovedText)}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-bold text-[#42634F] border border-[#C8D8C5] transition hover:bg-[#E5EDE2]"
                  >
                    {copiedId === 'interactive-main' ? (
                      <>
                        <Check className="h-3.5 w-3.5" /> Tersalin
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" /> Salin
                      </>
                    )}
                  </button>
                </div>

                <div className="mt-3 rounded-2xl border border-[#C8D8C5] bg-[#E5EDE2] p-5 text-sm font-medium leading-7 text-[#294B45]">
                  &ldquo;{currentImprovedText}&rdquo;
                </div>

                {/* What Changed Breakdown */}
                <div className="mt-6 rounded-2xl bg-white p-5 border border-[#DCE4D9]">
                  <h4 className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#294B45]">
                    <Sparkles className="h-4 w-4 text-[#8BA58A]" />
                    Apa yang Diperbaiki?
                  </h4>
                  <ul className="mt-3 space-y-2 text-xs leading-6 text-[#52635A]">
                    {rewriteResult.changesApplied.map((change, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-1 h-3.5 w-3.5 shrink-0 text-[#42634F]" />
                        <span>{change}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Practice Your Own Rewrite Mini-Box */}
            <div className="rounded-[2rem] border border-[#DCE6D8] bg-[#F7F5ED]/70 p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-[#E5EDE2] p-3 text-[#42634F]">
                    <Lightbulb size={22} />
                  </div>
                  <div>
                    <h3 className="text-base font-extrabold text-[#294B45]">
                      Latihan: Tulis Versi Perbaikanmu Sendiri!
                    </h3>
                    <p className="text-xs text-[#68746C]">
                      Uji apakah versi kalimat buatanmu sendiri sudah lebih santun dibanding komentar awal.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-4 grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
                <textarea
                  value={userPractice}
                  onChange={(e) => {
                    setUserPractice(e.target.value);
                    setPracticeEval(null);
                  }}
                  rows={2}
                  placeholder="Tulis ulang komentar di atas dengan bahasamu sendiri yang lebih santun..."
                  className="w-full resize-none rounded-2xl border border-[#DCE4D9] bg-white p-4 text-sm leading-6 text-[#343B38] outline-none transition placeholder:text-[#A2ACA3] focus:border-[#8BA58A] focus:ring-2 focus:ring-[#E5EDE2]"
                />
                <button
                  type="button"
                  onClick={handleEvaluatePractice}
                  disabled={!userPractice.trim()}
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#B77D60] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#9F6A4F] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Evaluasi Versiku <ArrowRight size={16} />
                </button>
              </div>

              {practiceEval && (
                <div className="mt-4 flex flex-col justify-between gap-4 rounded-2xl border border-[#C8D8C5] bg-white p-5 sm:flex-row sm:items-center">
                  <div>
                    <p className="text-xs font-extrabold uppercase tracking-wider text-[#42634F]">
                      Hasil Evaluasi Latihanmu • {practiceEval.categoryName}
                    </p>
                    <p className="mt-1 text-sm text-[#52635A]">
                      {practiceEval.summary}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-3 rounded-2xl bg-[#F7F5ED] px-4 py-2.5 text-xs font-bold">
                    <div className="text-center">
                      <span className="block text-[10px] text-[#849087]">Awal</span>
                      <span className="text-base font-extrabold text-[#68746C]">
                        {rewriteResult.analysis.ethicsScore}
                      </span>
                    </div>
                    <ArrowRight className="h-4 w-4 text-[#8BA58A]" />
                    <div className="text-center">
                      <span className="block text-[10px] text-[#849087]">Versimu</span>
                      <span className="text-base font-extrabold text-[#294B45]">
                        {practiceEval.ethicsScore}
                      </span>
                    </div>
                    <span
                      className={`rounded-full px-2.5 py-1 text-[11px] font-extrabold ${
                        scoreDelta > 0
                          ? 'bg-[#E5EDE2] text-[#294B45]'
                          : scoreDelta === 0
                          ? 'bg-[#ECEEE8] text-[#52635A]'
                          : 'bg-[#FCECE9] text-[#9E3524]'
                      }`}
                    >
                      {scoreDelta > 0 ? `+${scoreDelta} poin` : `${scoreDelta} poin`}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ==================== TAB 2: CURATED EXAMPLES DATASET ==================== */}
        {activeTab === 'examples' && (
          <div className="mt-10">
            {/* Topic Filter Pills */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedTopic('Semua')}
                className={`cursor-pointer rounded-full px-4 py-2 text-xs font-bold transition ${
                  selectedTopic === 'Semua'
                    ? 'bg-[#294B45] text-white'
                    : 'border border-[#DCE4D9] bg-[#F7F5ED] text-[#52635A] hover:bg-[#E5EDE2]'
                }`}
              >
                Semua Topik ({REWRITE_EXAMPLES.length})
              </button>
              {REWRITE_TOPICS.map((topic) => (
                <button
                  key={topic}
                  type="button"
                  onClick={() => setSelectedTopic(topic)}
                  className={`cursor-pointer rounded-full px-4 py-2 text-xs font-bold transition ${
                    selectedTopic === topic
                      ? 'bg-[#294B45] text-white'
                      : 'border border-[#DCE4D9] bg-[#F7F5ED] text-[#52635A] hover:bg-[#E5EDE2]'
                  }`}
                >
                  {topic}
                </button>
              ))}
            </div>

            {/* Examples Grid */}
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {filteredExamples.map((ex) => {
                const showingAlt = Boolean(showAltMap[ex.id]);
                const displayedImproved = showingAlt
                  ? ex.alternativeImproved
                  : ex.improved;

                return (
                  <article
                    key={ex.id}
                    className="flex flex-col justify-between rounded-3xl border border-[#E3E8DF] bg-[#F7F5ED] p-6 transition hover:shadow-md"
                  >
                    <div>
                      {/* Card Meta Badges */}
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-full bg-white px-3 py-1 text-[11px] font-extrabold text-[#294B45] border border-[#DCE4D9]">
                          {ex.topic}
                        </span>
                        <span className="rounded-full bg-[#F5E8DE] px-3 py-1 text-[11px] font-bold text-[#9E5B3C]">
                          {ex.categoryLabel}
                        </span>
                      </div>

                      {/* Original */}
                      <p className="mt-5 text-[11px] font-bold uppercase tracking-wider text-[#849087]">
                        Original Comment
                      </p>
                      <div className="mt-2 rounded-2xl border border-[#EBD9CE] bg-white p-4 text-sm leading-6 text-[#68746C]">
                        &ldquo;{ex.original}&rdquo;
                      </div>

                      <div className="my-3.5 flex justify-center text-[#B77D60]">
                        <RefreshCw size={20} />
                      </div>

                      {/* Improved */}
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#42634F]">
                          {showingAlt ? 'Alternatif Perbaikan' : 'Improved Comment'}
                        </p>
                        <button
                          type="button"
                          onClick={() =>
                            setShowAltMap((prev) => ({
                              ...prev,
                              [ex.id]: !prev[ex.id],
                            }))
                          }
                          className="cursor-pointer text-[11px] font-bold text-[#B77D60] hover:underline"
                        >
                          {showingAlt ? 'Lihat Versi Utama' : 'Lihat Versi Lain'}
                        </button>
                      </div>
                      <div className="mt-2 rounded-2xl border border-[#C8D8C5] bg-[#E5EDE2] p-4 text-sm font-medium leading-6 text-[#294B45]">
                        &ldquo;{displayedImproved}&rdquo;
                      </div>

                      {/* Why Problematic */}
                      <div className="mt-4 rounded-2xl bg-white p-4 border border-[#ECEEE8]">
                        <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#B77D60]">
                          Mengapa Perlu Diperbaiki?
                        </p>
                        <p className="mt-1.5 text-xs leading-6 text-[#52635A]">
                          {ex.whyProblematic}
                        </p>

                        <p className="mt-3 text-[11px] font-extrabold uppercase tracking-wider text-[#294B45]">
                          Poin Perubahan:
                        </p>
                        <ul className="mt-1.5 space-y-1 text-xs leading-5 text-[#68746C]">
                          {ex.whatChanged.map((point, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#42634F]" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Footer Actions */}
                    <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#E3E8DF] pt-4">
                      <span className="text-[11px] font-bold italic text-[#42634F]">
                        Prinsip: {ex.ethicsPrinciple}
                      </span>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleCopy(ex.id, displayedImproved)}
                          className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-[#42634F] border border-[#DCE4D9] transition hover:bg-[#E5EDE2]"
                        >
                          {copiedId === ex.id ? (
                            <>
                              <Check className="h-3.5 w-3.5" /> Tersalin
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" /> Salin
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => onSendToCheck(ex.original)}
                          className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#294B45] px-3.5 py-1.5 text-xs font-bold text-white transition hover:bg-[#3C655B]"
                        >
                          Uji di Comment Check
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
