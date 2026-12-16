import React, { useEffect, useState } from 'react';
import {
  AlertOctagon,
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Copy,
  History,
  Info,
  MessageCircle,
  RefreshCw,
  RotateCcw,
  Send,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  COMMENT_CATEGORIES,
  QUICK_TEST_COMMENTS,
} from '../data/commentDataset';
import {
  CommentAnalysisResult,
  CommentCategoryId,
} from '../types/comment';
import { analyzeComment } from '../utils/commentAnalyzer';

interface CommentCheckSectionProps {
  externalDraft?: string;
  externalTrigger?: number;
  onSendToRewrite: (commentText: string) => void;
}

const CATEGORY_STYLES: Record<
  CommentCategoryId,
  {
    badgeBg: string;
    badgeText: string;
    cardBg: string;
    border: string;
    barColor: string;
    scoreColor: string;
  }
> = {
  positif: {
    badgeBg: 'bg-[#E5EDE2]',
    badgeText: 'text-[#294B45]',
    cardBg: 'bg-[#F3F7F1]',
    border: 'border-[#C8D8C5]',
    barColor: 'bg-[#42634F]',
    scoreColor: 'text-[#294B45]',
  },
  kritik_konstruktif: {
    badgeBg: 'bg-[#E4F1F3]',
    badgeText: 'text-[#1F4E56]',
    cardBg: 'bg-[#F2F8F9]',
    border: 'border-[#BBDCE2]',
    barColor: 'bg-[#2D6A73]',
    scoreColor: 'text-[#1F4E56]',
  },
  perlu_diperhalus: {
    badgeBg: 'bg-[#FDF3E3]',
    badgeText: 'text-[#8A5A1E]',
    cardBg: 'bg-[#FFFBF4]',
    border: 'border-[#EED2A2]',
    barColor: 'bg-[#C98838]',
    scoreColor: 'text-[#8A5A1E]',
  },
  komentar_kasar: {
    badgeBg: 'bg-[#FCECE9]',
    badgeText: 'text-[#9E3524]',
    cardBg: 'bg-[#FFF7F5]',
    border: 'border-[#F0C0B7]',
    barColor: 'bg-[#C8533E]',
    scoreColor: 'text-[#9E3524]',
  },
  perundungan_ancaman: {
    badgeBg: 'bg-[#FBE4E4]',
    badgeText: 'text-[#8F2020]',
    cardBg: 'bg-[#FFF5F5]',
    border: 'border-[#E8B0B0]',
    barColor: 'bg-[#A62626]',
    scoreColor: 'text-[#8F2020]',
  },
};

function CategoryIcon({ categoryId }: { categoryId: CommentCategoryId }) {
  switch (categoryId) {
    case 'positif':
      return <ShieldCheck className="h-5 w-5" />;
    case 'kritik_konstruktif':
      return <CheckCircle2 className="h-5 w-5" />;
    case 'perlu_diperhalus':
      return <AlertTriangle className="h-5 w-5" />;
    case 'komentar_kasar':
      return <ShieldAlert className="h-5 w-5" />;
    case 'perundungan_ancaman':
      return <AlertOctagon className="h-5 w-5" />;
  }
}

export default function CommentCheckSection({
  externalDraft,
  externalTrigger,
  onSendToRewrite,
}: CommentCheckSectionProps) {
  const [comment, setComment] = useState('');
  const [result, setResult] = useState<CommentAnalysisResult | null>(null);
  const [history, setHistory] = useState<CommentAnalysisResult[]>([]);
  const [showCategoriesGuide, setShowCategoriesGuide] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (externalDraft && externalTrigger) {
      setComment(externalDraft);
      const analyzed = analyzeComment(externalDraft);
      setResult(analyzed);
      setHistory((prev) => [
        analyzed,
        ...prev.filter((item) => item.originalComment !== analyzed.originalComment).slice(0, 4),
      ]);
    }
  }, [externalDraft, externalTrigger]);

  const handleAnalyze = (inputText?: string) => {
    const target = (inputText ?? comment).trim();
    if (!target) return;
    if (inputText !== undefined) {
      setComment(inputText);
    }
    const analyzed = analyzeComment(target);
    setResult(analyzed);
    setCopied(false);
    setHistory((prev) => [
      analyzed,
      ...prev.filter((item) => item.originalComment !== analyzed.originalComment).slice(0, 4),
    ]);
  };

  const handleReset = () => {
    setComment('');
    setResult(null);
    setCopied(false);
  };

  const handleCopySuggestion = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback jika clipboard API tidak tersedia
    }
  };

  const wordCount = comment.trim() ? comment.trim().split(/\s+/).length : 0;
  const activeStyle = result ? CATEGORY_STYLES[result.categoryId] : null;
  const needsImprovement =
    result &&
    result.categoryId !== 'positif' &&
    result.categoryId !== 'kritik_konstruktif';

  return (
    <section id="comment-check" className="px-6 py-20 md:px-12">
      <div className="mx-auto max-w-5xl">
        {/* Heading */}
        <div className="text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-[#8BA58A]">
            Let&apos;s Check Your Comment
          </p>

          <h2 className="mt-3 text-3xl font-extrabold text-[#294B45] md:text-4xl">
            Think Before You Post!
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-[#68746C]">
            Tulis komentar yang ingin kamu periksa. Sistem klasifikasi{' '}
            <span className="font-semibold text-[#42634F]">rule-based</span>{' '}
            COMMENTWISE akan mendeteksi kategori, tingkat risiko, alasan etis,
            serta saran perbaikannya sebelum kamu mengirimkannya.
          </p>
        </div>

        {/* Main Interactive Card */}
        <div className="mt-10 rounded-[2rem] border border-[#E3E8DF] bg-white p-6 shadow-lg md:p-9">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-[#E5EDE2] p-3 text-[#42634F]">
                <MessageCircle size={24} />
              </div>

              <div>
                <h3 className="font-extrabold text-[#294B45]">Comment Check</h3>
                <p className="text-sm text-[#849087]">
                  Klasifikasi &amp; evaluasi etika komentar otomatis
                </p>
              </div>
            </div>

            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F7F5ED] px-3.5 py-1.5 text-xs font-bold text-[#52635A] border border-[#DCE4D9]">
              <Sparkles className="h-3.5 w-3.5 text-[#8BA58A]" />
              Rule-Based Engine v1
            </span>
          </div>

          {/* Quick Sample Chips */}
          <div className="mt-6">
            <p className="text-xs font-bold uppercase tracking-wider text-[#849087]">
              Coba Contoh Komentar Cepat:
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {QUICK_TEST_COMMENTS.map((sample) => (
                <button
                  key={sample.id}
                  type="button"
                  onClick={() => handleAnalyze(sample.text)}
                  className="cursor-pointer rounded-full border border-[#DCE4D9] bg-[#FAFAF6] px-3.5 py-1.5 text-xs font-semibold text-[#42634F] transition hover:border-[#8BA58A] hover:bg-[#E5EDE2]"
                >
                  {sample.label}
                </button>
              ))}
            </div>
          </div>

          {/* Input Textarea */}
          <label
            htmlFor="comment-check-input"
            className="mb-2.5 mt-6 block text-sm font-bold text-[#52635A]"
          >
            Komentarmu
          </label>

          <textarea
            id="comment-check-input"
            value={comment}
            onChange={(e) => {
              setComment(e.target.value);
              if (result && e.target.value.trim() !== result.originalComment) {
                setResult(null);
              }
            }}
            placeholder="Tulis komentar yang ingin kamu periksa di sini... (contoh: 'Pendapat kamu tidak masuk akal!')"
            rows={4}
            className="w-full resize-none rounded-2xl border border-[#DCE4D9] bg-[#FAFAF6] p-5 text-sm leading-7 text-[#343B38] outline-none transition placeholder:text-[#A2ACA3] focus:border-[#8BA58A] focus:ring-2 focus:ring-[#E5EDE2]"
          />

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#929C93]">
            <span>
              Tips: klik salah satu contoh di atas atau ketik komentarmu sendiri.
            </span>
            <span>
              {wordCount} kata • {comment.length} karakter
            </span>
          </div>

          {/* Action Buttons */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => handleAnalyze()}
              disabled={!comment.trim()}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#294B45] px-7 py-3.5 text-sm font-bold text-white transition hover:bg-[#3C655B] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Send size={16} /> Periksa Komentar
            </button>

            {comment.trim() && (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#DCE4D9] bg-[#F7F5ED] px-5 py-3.5 text-sm font-semibold text-[#52635A] transition hover:bg-[#E5EDE2]"
              >
                <RotateCcw size={15} /> Reset
              </button>
            )}
          </div>

          {/* Analysis Result Panel */}
          {result && activeStyle && (
            <div
              className={`mt-8 rounded-3xl border-2 p-6 transition-all ${activeStyle.cardBg} ${activeStyle.border}`}
            >
              {/* Top Result Header */}
              <div className="flex flex-col justify-between gap-4 border-b border-black/5 pb-5 sm:flex-row sm:items-center">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-extrabold ${activeStyle.badgeBg} ${activeStyle.badgeText}`}
                    >
                      <CategoryIcon categoryId={result.categoryId} />
                      {result.categoryName}
                    </span>

                    {result.isMixedFeedback && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-bold text-[#9E3524] border border-[#F0C0B7]">
                        Kritik Tercampur Hinaan
                      </span>
                    )}
                  </div>

                  <p className="text-sm font-semibold leading-relaxed text-[#343B38]">
                    {result.summary}
                  </p>
                </div>

                {/* Ethics Score Meter */}
                <div className="shrink-0 rounded-2xl bg-white px-5 py-3.5 text-center shadow-sm border border-black/5 sm:min-w-[140px]">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#849087]">
                    Skor Etika
                  </p>
                  <p className={`mt-0.5 text-3xl font-extrabold ${activeStyle.scoreColor}`}>
                    {result.ethicsScore}
                    <span className="text-sm font-semibold text-[#929C93]">/100</span>
                  </p>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#ECEEE8]">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${activeStyle.barColor}`}
                      style={{ width: `${result.ethicsScore}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Analyzed Comment Box */}
              <div className="mt-5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#68746C]">
                  Komentar yang Diperiksa
                </p>
                <div className="mt-2 rounded-2xl bg-white p-4 text-sm italic leading-7 text-[#343B38] border border-black/5">
                  &ldquo;{result.originalComment}&rdquo;
                </div>
              </div>

              {/* Detected Rule-Based Signals */}
              <div className="mt-5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#68746C]">
                  Indikator Terdeteksi (Rule-Based)
                </p>

                {result.detectedSignals.length === 0 ? (
                  <div className="mt-2 flex items-center gap-2 rounded-2xl bg-white px-4 py-3 text-xs font-semibold text-[#42634F] border border-[#DCE4D9]">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    Tidak ditemukan kata kasar, serangan personal, maupun pola agresif.
                  </div>
                ) : (
                  <div className="mt-2 grid gap-2.5 sm:grid-cols-2">
                    {result.detectedSignals.map((sig) => (
                      <div
                        key={sig.id}
                        className="rounded-2xl bg-white p-3.5 border border-black/5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-xs font-extrabold text-[#343B38]">
                            {sig.label}
                          </span>
                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                              sig.severity === 'kritis'
                                ? 'bg-[#FBE4E4] text-[#8F2020]'
                                : sig.severity === 'tinggi'
                                ? 'bg-[#FCECE9] text-[#9E3524]'
                                : 'bg-[#FDF3E3] text-[#8A5A1E]'
                            }`}
                          >
                            {sig.severity}
                          </span>
                        </div>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {sig.matchedTerms.map((term) => (
                            <span
                              key={term}
                              className="rounded-lg bg-[#F7F5ED] px-2 py-0.5 text-[11px] font-bold text-[#52635A]"
                            >
                              &ldquo;{term}&rdquo;
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Explanation: Why it needs improvement / why it's good */}
              <div className="mt-5 grid gap-4 md:grid-cols-2">
                <div className="rounded-2xl bg-white p-4 border border-black/5">
                  <h4 className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#294B45]">
                    <Info className="h-4 w-4 text-[#8BA58A]" />
                    {needsImprovement
                      ? 'Mengapa Komentar Ini Perlu Diperbaiki?'
                      : 'Mengapa Komentar Ini Sudah Baik?'}
                  </h4>
                  <ul className="mt-3 space-y-2 text-xs leading-6 text-[#52635A]">
                    {result.whyNeedsImprovement.map((reason, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8BA58A]" />
                        <span>{reason}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl bg-white p-4 border border-black/5">
                  <h4 className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#294B45]">
                    <Sparkles className="h-4 w-4 text-[#B77D60]" />
                    Tips Etika Komunikasi Digital
                  </h4>
                  <ul className="mt-3 space-y-2 text-xs leading-6 text-[#52635A]">
                    {result.tips.map((tip, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B77D60]" />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Quick Rewrite Suggestion & CTA to Rewrite It */}
              {needsImprovement && (
                <div className="mt-5 rounded-2xl border border-[#C8D8C5] bg-[#E5EDE2]/80 p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#294B45]">
                      <RefreshCw className="h-4 w-4 text-[#42634F]" />
                      Saran Perbaikan Lebih Santun
                    </span>

                    <button
                      type="button"
                      onClick={() => handleCopySuggestion(result.suggestedRewrites.empatik)}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-bold text-[#42634F] transition hover:bg-[#F7F5ED]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5" /> Tersalin
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" /> Salin Saran
                        </>
                      )}
                    </button>
                  </div>

                  <p className="mt-3 rounded-xl bg-white p-4 text-sm font-medium leading-7 text-[#294B45]">
                    &ldquo;{result.suggestedRewrites.empatik}&rdquo;
                  </p>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <p className="text-xs text-[#42634F]">
                      Ingin lihat gaya perbaikan lain atau berlatih mengubahnya sendiri?
                    </p>
                    <button
                      type="button"
                      onClick={() => onSendToRewrite(result.originalComment)}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#294B45] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#3C655B]"
                    >
                      Buka di Rewrite It <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Session Check History */}
          {history.length > 0 && (
            <div className="mt-7 border-t border-[#ECEEE8] pt-5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#849087]">
                <History className="h-4 w-4" />
                Riwayat Pemeriksaan Sesi Ini ({history.length})
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {history.map((item, idx) => {
                  const st = CATEGORY_STYLES[item.categoryId];
                  return (
                    <button
                      key={`${item.originalComment}-${idx}`}
                      type="button"
                      onClick={() => {
                        setComment(item.originalComment);
                        setResult(item);
                      }}
                      className="flex max-w-xs cursor-pointer items-center gap-2 rounded-full border border-[#DCE4D9] bg-[#FAFAF6] px-3.5 py-1.5 text-left text-xs transition hover:border-[#8BA58A]"
                    >
                      <span
                        className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold ${st.badgeBg} ${st.badgeText}`}
                      >
                        {item.ethicsScore}
                      </span>
                      <span className="truncate text-[#52635A]">
                        {item.originalComment}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Collapsible Guide: 5 Comment Categories */}
        <div className="mt-6 rounded-[2rem] border border-[#E3E8DF] bg-white px-6 py-5 shadow-sm">
          <button
            type="button"
            onClick={() => setShowCategoriesGuide((prev) => !prev)}
            className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
          >
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-[#E5EDE2] p-2.5 text-[#42634F]">
                <BookOpen className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-extrabold text-[#294B45] sm:text-base">
                  Daftar 5 Kategori Klasifikasi Komentar COMMENTWISE
                </h3>
                <p className="text-xs text-[#849087]">
                  Pelajari dasar klasifikasi rule-based dari kategori aman hingga berisiko kritis.
                </p>
              </div>
            </div>

            <span className="inline-flex items-center gap-1 rounded-full bg-[#F7F5ED] px-3.5 py-1.5 text-xs font-bold text-[#42634F]">
              {showCategoriesGuide ? 'Sembunyikan' : 'Lihat Kategori'}
              {showCategoriesGuide ? (
                <ChevronUp className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
            </span>
          </button>

          {showCategoriesGuide && (
            <div className="mt-5 grid gap-4 border-t border-[#ECEEE8] pt-5 md:grid-cols-2 lg:grid-cols-3">
              {COMMENT_CATEGORIES.map((cat) => {
                const st = CATEGORY_STYLES[cat.id];
                return (
                  <div
                    key={cat.id}
                    className={`rounded-2xl border p-4 ${st.cardBg} ${st.border}`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-extrabold ${st.badgeBg} ${st.badgeText}`}
                      >
                        <CategoryIcon categoryId={cat.id} />
                        {cat.shortLabel}
                      </span>
                    </div>
                    <h4 className="mt-3 text-sm font-extrabold text-[#294B45]">
                      {cat.name}
                    </h4>
                    <p className="mt-1.5 text-xs leading-5 text-[#52635A]">
                      {cat.description}
                    </p>
                    <p className="mt-3 rounded-xl bg-white/90 p-2.5 text-[11px] italic text-[#68746C]">
                      Contoh: {cat.example}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
