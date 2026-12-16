import React from 'react';
import { EvidenceHotspot } from '../types/game';
import { Search, CheckCircle2, Sparkles, ShieldAlert } from 'lucide-react';

interface DetectivePortraitProps {
  mood: 'focused' | 'empathetic' | 'alert' | 'determined';
  size?: 'md' | 'lg';
}

export const DetectivePortrait: React.FC<DetectivePortraitProps> = ({
  mood,
  size = 'lg'
}) => {
  const palette = {
    focused: { coat: '#4A6880', scarf: '#D99B52', hat: '#5B527A' },
    empathetic: { coat: '#585075', scarf: '#E5B87B', hat: '#4A4363' },
    alert: { coat: '#3B566E', scarf: '#E07A5F', hat: '#4F476B' },
    determined: { coat: '#456178', scarf: '#D99B52', hat: '#5B527A' }
  }[mood];

  const dims = size === 'lg' ? 'w-28 h-32 sm:w-36 sm:h-40' : 'w-20 h-24';

  return (
    <div className={`relative shrink-0 ${dims} select-none drop-shadow-xl`}>
      <svg viewBox="0 0 160 180" className="w-full h-full overflow-visible">
        {/* Soft Backlight Aura */}
        <ellipse cx="80" cy="95" rx="62" ry="68" fill="#9E92CC" opacity="0.22" />

        {/* Trench Coat Body */}
        <path
          d="M22 178 C26 126, 134 126, 138 178 Z"
          fill={palette.coat}
          stroke="#262133"
          strokeWidth="3"
        />
        {/* Coat Collar & Lapels */}
        <path d="M55 126 L80 168 L64 178 L44 136 Z" fill="#324859" />
        <path d="M105 126 L80 168 L96 178 L116 136 Z" fill="#324859" />
        {/* Inner Cream Shirt */}
        <path d="M64 126 L96 126 L80 164 Z" fill="#F9F5EB" />

        {/* Warm Amber Scarf */}
        <rect
          x="54"
          y="116"
          width="52"
          height="16"
          rx="8"
          fill={palette.scarf}
          stroke="#262133"
          strokeWidth="2.5"
        />
        <path
          d="M86 130 L98 166 L81 166 L73 130 Z"
          fill={palette.scarf}
          stroke="#262133"
          strokeWidth="2.5"
        />

        {/* Neck */}
        <rect x="70" y="98" width="20" height="22" rx="6" fill="#F2C6AC" />

        {/* Head */}
        <path
          d="M48 66 C48 38, 112 38, 112 66 C112 94, 98 108, 80 108 C62 108, 48 94, 48 66 Z"
          fill="#FAD7C0"
          stroke="#262133"
          strokeWidth="2.5"
        />

        {/* Soft Blush */}
        <ellipse cx="60" cy="82" rx="6" ry="3.5" fill="#E8998D" opacity="0.45" />
        <ellipse cx="100" cy="82" rx="6" ry="3.5" fill="#E8998D" opacity="0.45" />

        {/* Hair Framing */}
        <path
          d="M44 68 C42 32, 118 32, 116 68 C113 52, 102 45, 90 49 C78 42, 56 47, 44 68 Z"
          fill="#2B243B"
        />
        <path d="M45 64 L41 94 L52 84 Z" fill="#2B243B" />
        <path d="M115 64 L119 94 L108 84 Z" fill="#2B243B" />

        {/* Detective Beret / Cap */}
        <path
          d="M42 44 Q80 18 118 44 Z"
          fill={palette.hat}
          stroke="#262133"
          strokeWidth="2.5"
        />
        <path
          d="M36 44 Q80 53 126 43 Q96 36 36 44 Z"
          fill="#352E4A"
          stroke="#262133"
          strokeWidth="2"
        />
        {/* Brass Bureau Pin on Cap */}
        <circle cx="80" cy="31" r="4.5" fill="#D99B52" stroke="#262133" strokeWidth="1.5" />

        {/* Expressive Eyes & Brows */}
        {mood === 'empathetic' ? (
          <>
            <path d="M57 62 Q64 59 71 62" stroke="#2B243B" strokeWidth="2.2" fill="none" strokeLinecap="round" />
            <path d="M89 62 Q96 59 103 62" stroke="#2B243B" strokeWidth="2.2" fill="none" strokeLinecap="round" />
            <path d="M58 72 Q64 67 70 72" stroke="#2B243B" strokeWidth="3" fill="none" strokeLinecap="round" />
            <path d="M90 72 Q96 67 102 72" stroke="#2B243B" strokeWidth="3" fill="none" strokeLinecap="round" />
            <path d="M73 91 Q80 95 87 91" stroke="#B56556" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          </>
        ) : (
          <>
            <ellipse cx="64" cy="71" rx="4.5" ry="5.5" fill="#2B243B" />
            <ellipse cx="96" cy="71" rx="4.5" ry="5.5" fill="#2B243B" />
            <circle cx="65.5" cy="69" r="1.7" fill="#FFF" />
            <circle cx="97.5" cy="69" r="1.7" fill="#FFF" />
            {mood === 'alert' ? (
              <>
                <path d="M56 61 L71 64" stroke="#2B243B" strokeWidth="2.8" strokeLinecap="round" />
                <path d="M104 61 L89 64" stroke="#2B243B" strokeWidth="2.8" strokeLinecap="round" />
                <path d="M73 93 Q80 88 87 93" stroke="#B56556" strokeWidth="2.5" fill="none" strokeLinecap="round" />
              </>
            ) : (
              <>
                <path d="M57 62 Q64 59 71 62" stroke="#2B243B" strokeWidth="2.4" fill="none" strokeLinecap="round" />
                <path d="M89 62 Q96 59 103 62" stroke="#2B243B" strokeWidth="2.4" fill="none" strokeLinecap="round" />
                <path d="M72 90 Q80 96 88 90" stroke="#B56556" strokeWidth="2.5" fill="none" strokeLinecap="round" />
              </>
            )}
          </>
        )}

        {/* Magnifying Glass Held Up */}
        <circle
          cx="126"
          cy="112"
          r="16"
          fill="#B8D4E3"
          fillOpacity="0.5"
          stroke="#D99B52"
          strokeWidth="4.5"
        />
        <path d="M119 105 Q124 101 130 104" stroke="#FFF" strokeWidth="2" fill="none" strokeLinecap="round" />
        <line
          x1="138"
          y1="124"
          x2="152"
          y2="140"
          stroke="#6E4726"
          strokeWidth="6"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
};

interface VisualNovelDialogueProps {
  speakerName: string;
  mood: 'focused' | 'empathetic' | 'alert' | 'determined';
  text: string;
  subTag?: string;
  actionButton?: React.ReactNode;
}

export const VisualNovelDialogue: React.FC<VisualNovelDialogueProps> = ({
  speakerName,
  mood,
  text,
  subTag = 'INVESTIGATION LOG',
  actionButton
}) => {
  return (
    <div className="relative flex items-end gap-3 sm:gap-5 pt-2">
      <DetectivePortrait mood={mood} size="lg" />

      <div className="flex-1 bg-[#262235]/95 text-[#F9F5EB] border-2 border-[#D99B52] rounded-3xl p-4 sm:p-5 shadow-2xl backdrop-blur-md">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
          <div className="flex items-center gap-2">
            <span className="px-3 py-0.5 rounded-full bg-[#D99B52] text-[#231F30] text-xs font-extrabold tracking-wide">
              {speakerName}
            </span>
            <span className="text-[11px] font-mono-dossier text-[#B8AFC9]">
              {subTag}
            </span>
          </div>
        </div>

        <p className="text-sm sm:text-base text-[#F9F5EB] leading-relaxed">
          “{text}”
        </p>

        {actionButton && (
          <div className="mt-3 pt-2.5 border-t border-white/10 flex justify-end">
            {actionButton}
          </div>
        )}
      </div>
    </div>
  );
};

interface InteractiveCrimeSceneProps {
  caseId: string;
  hotspots: EvidenceHotspot[];
  inspectedIds: string[];
  activeHotspot: EvidenceHotspot | null;
  onSelectHotspot: (spot: EvidenceHotspot) => void;
}

export const InteractiveCrimeScene: React.FC<InteractiveCrimeSceneProps> = ({
  caseId,
  hotspots,
  inspectedIds,
  activeHotspot,
  onSelectHotspot
}) => {
  const renderSceneArtwork = () => {
    switch (caseId) {
      case 'CASE 001':
        return (
          <svg viewBox="0 0 900 420" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
            <defs>
              <linearGradient id="bg1" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2D2940" />
                <stop offset="100%" stopColor="#524B6E" />
              </linearGradient>
            </defs>
            <rect width="900" height="420" fill="url(#bg1)" />
            <rect x="65" y="34" width="190" height="150" rx="10" fill="#6F8FAF" opacity="0.35" stroke="#9A90B8" strokeWidth="3" />
            <circle cx="195" cy="76" r="22" fill="#F7D794" opacity="0.75" />
            <path d="M0 270 L900 270 L900 420 L0 420 Z" fill="#6E5242" />
            <rect x="0" y="264" width="900" height="12" fill="#8C6B58" />
            <rect x="165" y="115" width="215" height="165" rx="8" transform="rotate(-4 165 115)" fill="#F9F5EB" stroke="#D99B52" strokeWidth="3.5" />
            <rect x="186" y="134" width="165" height="85" rx="5" transform="rotate(-4 186 134)" fill="#9BAEC8" opacity="0.55" />
            <circle cx="268" cy="175" r="26" fill="#D99B52" opacity="0.85" />
            <rect x="192" y="228" width="105" height="10" rx="5" transform="rotate(-4 192 228)" fill="#5A526E" />
            <rect x="495" y="80" width="265" height="165" rx="14" fill="#231F30" stroke="#8B7EC8" strokeWidth="3.5" />
            <rect x="510" y="96" width="235" height="132" rx="7" fill="#322D45" />
            <rect x="605" y="245" width="45" height="26" fill="#4B4463" />
            <rect x="570" y="266" width="115" height="10" rx="5" fill="#685F87" />
            <rect x="524" y="110" width="185" height="28" rx="7" fill="#E07A5F" opacity="0.88" />
            <rect x="524" y="146" width="205" height="28" rx="7" fill="#81B29A" opacity="0.8" />
            <rect x="524" y="182" width="165" height="26" rx="7" fill="#D99B52" opacity="0.8" />
            <rect x="415" y="295" width="112" height="62" rx="12" transform="rotate(7 415 295)" fill="#242033" stroke="#D99B52" strokeWidth="3" />
            <rect x="725" y="288" width="44" height="50" rx="7" fill="#F9F5EB" />
            <path d="M769 299 C786 299, 786 326, 769 326" stroke="#F9F5EB" strokeWidth="6" fill="none" />
          </svg>
        );

      case 'CASE 002':
        return (
          <svg viewBox="0 0 900 420" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
            <defs>
              <linearGradient id="bg2" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1B1E30" />
                <stop offset="100%" stopColor="#353252" />
              </linearGradient>
              <radialGradient id="lampGlow2" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#F5C982" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#F5C982" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="900" height="420" fill="url(#bg2)" />
            <rect x="80" y="36" width="195" height="165" rx="10" fill="#2A3A59" stroke="#6E7B9E" strokeWidth="3" />
            <line x1="177" y1="36" x2="177" y2="201" stroke="#6E7B9E" strokeWidth="2" />
            <line x1="80" y1="118" x2="275" y2="118" stroke="#6E7B9E" strokeWidth="2" />
            <circle cx="132" cy="76" r="16" fill="#E8DFC8" opacity="0.7" />
            <rect x="0" y="268" width="900" height="152" fill="#463B4D" />
            <rect x="0" y="262" width="900" height="10" fill="#63536B" />
            <circle cx="165" cy="230" r="140" fill="url(#lampGlow2)" />
            <path d="M136 198 L194 198 L182 164 L148 164 Z" fill="#D99B52" />
            <rect x="162" y="198" width="6" height="64" fill="#8D7B94" />
            <rect x="255" y="200" width="126" height="76" rx="12" transform="rotate(-6 255 200)" fill="#181624" stroke="#E07A5F" strokeWidth="3.5" />
            <path d="M282 204 L314 238 L296 272 M334 202 L314 238 L356 260" stroke="#9AB8D1" strokeWidth="1.8" opacity="0.8" />
            <circle cx="372" cy="202" r="14" fill="#E07A5F" />
            <text x="372" y="207" textAnchor="middle" fill="#FFF" fontSize="12" fontWeight="bold">99+</text>
            <rect x="515" y="118" width="245" height="146" rx="12" fill="#252238" stroke="#8B7EC8" strokeWidth="3.5" />
            <rect x="530" y="134" width="215" height="112" rx="5" fill="#322E4A" />
            <rect x="546" y="148" width="88" height="66" rx="5" fill="#8B7EC8" opacity="0.45" />
            <rect x="644" y="152" width="86" height="14" rx="4" fill="#E07A5F" opacity="0.88" />
            <rect x="644" y="174" width="76" height="14" rx="4" fill="#E07A5F" opacity="0.68" />
            <rect x="644" y="196" width="80" height="14" rx="4" fill="#D99B52" opacity="0.75" />
            <rect x="385" y="298" width="168" height="92" rx="6" transform="rotate(3 385 298)" fill="#F9F5EB" stroke="#C7BCA6" strokeWidth="2.5" />
            <line x1="404" y1="320" x2="532" y2="326" stroke="#8B7EC8" strokeWidth="2.5" />
            <line x1="402" y1="340" x2="526" y2="346" stroke="#8B7EC8" strokeWidth="2.5" />
            <line x1="400" y1="360" x2="495" y2="365" stroke="#E07A5F" strokeWidth="2.5" />
          </svg>
        );

      case 'CASE 003':
        return (
          <svg viewBox="0 0 900 420" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
            <rect width="900" height="420" fill="#423D54" />
            <rect x="60" y="34" width="245" height="155" rx="12" fill="#7D98B3" opacity="0.35" stroke="#C5BDD6" strokeWidth="3" />
            <rect x="0" y="262" width="900" height="158" fill="#7A5C49" />
            <rect x="0" y="256" width="900" height="10" fill="#9C7A63" />
            <rect x="150" y="148" width="185" height="125" rx="12" fill="#F9F5EB" stroke="#D99B52" strokeWidth="3.5" />
            <rect x="172" y="174" width="132" height="32" rx="9" fill="#8B7EC8" opacity="0.3" />
            <text x="238" y="195" textAnchor="middle" fill="#2C2836" fontSize="16" fontWeight="bold">"Serius nih?"</text>
            <rect x="415" y="102" width="198" height="152" rx="14" fill="#2B273B" stroke="#9BAEC8" strokeWidth="3.5" />
            <text x="514" y="182" textAnchor="middle" fill="#C8BFD8" fontSize="15" fontWeight="bold">Postingan Dihapus</text>
            <rect x="615" y="226" width="200" height="120" rx="12" fill="#F9F5EB" stroke="#6B8E9B" strokeWidth="3.5" />
            <rect x="635" y="248" width="160" height="18" rx="5" fill="#6B8E9B" opacity="0.35" />
            <rect x="635" y="276" width="135" height="18" rx="5" fill="#81B29A" opacity="0.45" />
          </svg>
        );

      case 'CASE 004':
        return (
          <svg viewBox="0 0 900 420" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
            <rect width="900" height="420" fill="#272A3D" />
            <rect x="0" y="272" width="900" height="148" fill="#3B3E54" />
            <rect x="160" y="102" width="210" height="152" rx="12" fill="#1E2030" stroke="#E07A5F" strokeWidth="3.5" />
            <rect x="184" y="128" width="162" height="26" rx="7" fill="#E07A5F" opacity="0.78" />
            <rect x="184" y="164" width="145" height="26" rx="7" fill="#E07A5F" opacity="0.58" />
            <rect x="490" y="124" width="245" height="148" rx="14" fill="#232638" stroke="#D99B52" strokeWidth="3.5" />
            <rect x="518" y="158" width="86" height="38" rx="9" fill="#E07A5F" />
            <text x="561" y="182" textAnchor="middle" fill="#FFF" fontSize="13" fontWeight="bold">BLOKIR</text>
            <rect x="620" y="158" width="86" height="38" rx="9" fill="#D99B52" />
            <text x="663" y="182" textAnchor="middle" fill="#2C2836" fontSize="13" fontWeight="bold">LAPOR</text>
            <rect x="355" y="284" width="190" height="102" rx="10" fill="#F9F5EB" stroke="#8B7EC8" strokeWidth="3.5" />
            <line x1="378" y1="312" x2="520" y2="312" stroke="#5D567A" strokeWidth="3.5" />
            <line x1="378" y1="338" x2="495" y2="338" stroke="#81B29A" strokeWidth="3.5" />
          </svg>
        );

      default:
        return (
          <svg viewBox="0 0 900 420" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
            <rect width="900" height="420" fill="#32354A" />
            <rect x="0" y="268" width="900" height="152" fill="#544959" />
            <rect x="160" y="124" width="205" height="142" rx="10" fill="#F9F5EB" stroke="#E07A5F" strokeWidth="3.5" />
            <rect x="184" y="152" width="158" height="26" rx="5" fill="#E07A5F" opacity="0.25" />
            <text x="263" y="169" textAnchor="middle" fill="#B54932" fontSize="12" fontWeight="bold">DATA PRIBADI BOCOR</text>
            <rect x="520" y="102" width="225" height="152" rx="12" fill="#252838" stroke="#D99B52" strokeWidth="3.5" />
            <rect x="544" y="132" width="176" height="24" rx="5" fill="#81B29A" opacity="0.65" />
            <rect x="544" y="168" width="176" height="24" rx="5" fill="#E07A5F" opacity="0.75" />
            <rect x="355" y="282" width="195" height="106" rx="10" fill="#F9F5EB" stroke="#8B7EC8" strokeWidth="3.5" />
            <text x="452" y="318" textAnchor="middle" fill="#4E4376" fontSize="13" fontWeight="bold">PIAGAM KOMUNITAS</text>
            <line x1="382" y1="340" x2="522" y2="340" stroke="#6B8E9B" strokeWidth="3.5" />
          </svg>
        );
    }
  };

  return (
    <div className="space-y-3">
      {/* Interactive Scene Canvas (No overlapping bottom modal!) */}
      <div className="relative w-full h-[270px] sm:h-[310px] rounded-3xl overflow-hidden border-2 border-[#D99B52]/70 shadow-2xl bg-[#1F1C2E]">
        {renderSceneArtwork()}

        <div className="absolute top-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
          <span className="px-3.5 py-1.5 rounded-full text-xs font-extrabold bg-[#1F1C2E]/90 text-[#F9F5EB] border border-[#D99B52]/60 backdrop-blur-md shadow">
            TKP INTERAKTIF • Klik Pin Bukti ({inspectedIds.length}/{hotspots.length})
          </span>
          {caseId === 'CASE 002' && (
            <span className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#E07A5F]/95 text-white flex items-center gap-1.5 shadow">
              <ShieldAlert className="w-3.5 h-3.5" />
              Kasus Sensitif: Dampak Cyberbullying
            </span>
          )}
        </div>

        {/* Clickable Evidence Pins (Always 100% unobstructed) */}
        {hotspots.map((spot, idx) => {
          const isInspected = inspectedIds.includes(spot.id);
          const isActive = activeHotspot?.id === spot.id;

          return (
            <button
              key={spot.id}
              type="button"
              onClick={() => onSelectHotspot(spot)}
              style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
              className={`-translate-x-1/2 -translate-y-1/2 absolute flex items-center gap-1.5 px-3.5 py-2 rounded-full font-extrabold text-xs transition-all cursor-pointer shadow-xl ${
                isActive
                  ? 'bg-[#D99B52] text-[#231F30] scale-110 ring-4 ring-[#F9F5EB] z-20'
                  : isInspected
                  ? 'bg-[#6B8E9B] text-white hover:scale-105 z-10'
                  : 'bg-[#F9F5EB] text-[#2C2836] border-2 border-[#D99B52] animate-bounce hover:scale-110 z-10'
              }`}
            >
              {isInspected ? (
                <CheckCircle2 className="w-4 h-4 shrink-0" />
              ) : (
                <Search className="w-4 h-4 shrink-0 text-[#B8742A]" />
              )}
              <span className="whitespace-nowrap">Bukti #{idx + 1}</span>
            </button>
          );
        })}
      </div>

      {/* Dedicated Evidence Dossier Bar Below the Scene */}
      {activeHotspot && (
        <div className="bg-[#FFFDF8] border-2 border-[#D99B52] rounded-2xl p-3.5 sm:p-4 shadow-lg">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-md text-[11px] font-extrabold bg-[#8B7EC8]/20 text-[#4E4376]">
                {activeHotspot.tag}
              </span>
              <h4 className="font-bold text-sm sm:text-base text-[#2C2836]">
                {activeHotspot.label}
              </h4>
            </div>
            <span className="text-[11px] font-bold text-[#498C6D] flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> Bukti Tercatat
            </span>
          </div>
          <div className="bg-[#F4EFE4] border-l-4 border-[#6B8E9B] px-3 py-2 rounded-r-xl text-xs sm:text-sm text-[#2C2836] font-semibold mb-1.5">
            {activeHotspot.snippet}
          </div>
          <p className="text-xs text-[#575066]">
            <strong className="text-[#2C2836]">Catatan:</strong> {activeHotspot.clueNote}
          </p>
        </div>
      )}
    </div>
  );
};