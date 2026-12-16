import React, { useState } from 'react';
import {
  ArrowRight,
  ShieldCheck,
  Heart,
  Gamepad2,
  Sparkles,
  Lightbulb,
} from 'lucide-react';

import Navbar from '../components/Navbar';
import CommentCheckSection from '../components/CommentCheckSection';
import RewriteItSection from '../components/RewriteItSection';

interface HomeProps {
  onStart?: () => void;
}

export default function Home({ onStart }: HomeProps) {
  const [rewriteDraft, setRewriteDraft] = useState<string>('');
  const [rewriteTrigger, setRewriteTrigger] = useState<number>(0);
  const [checkDraft, setCheckDraft] = useState<string>('');
  const [checkTrigger, setCheckTrigger] = useState<number>(0);

  const handleSendToRewrite = (commentText: string) => {
    setRewriteDraft(commentText);
    setRewriteTrigger((prev) => prev + 1);
    document.getElementById('rewrite')?.scrollIntoView({
      behavior: 'smooth',
    });
  };

  const handleSendToCheck = (commentText: string) => {
    setCheckDraft(commentText);
    setCheckTrigger((prev) => prev + 1);
    document.getElementById('comment-check')?.scrollIntoView({
      behavior: 'smooth',
    });
  };

  return (
    <div className="min-h-screen bg-[#F7F5ED] text-[#343B38]">
      <Navbar />

      {/* HOME / HERO */}
      <section id="home" className="px-6 py-24 md:px-12 md:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-[#E5EDE2] px-4 py-2 text-sm font-semibold text-[#42634F]">
              <ShieldCheck size={17} />
              Digital Communication Awareness
            </div>

            <h1 className="text-4xl font-extrabold leading-tight text-[#294B45] md:text-6xl">
              Think Before
              <br />
              You <span className="text-[#8BA58A]">Comment.</span>
            </h1>

            <p className="mt-6 max-w-lg leading-8 text-[#68746C]">
              Setiap kata memiliki dampak. Mari belajar membangun komunikasi
              digital yang lebih bijak, positif, dan bertanggung jawab bersama
              COMMENTWISE.
            </p>

            <div className="mt-8">
              <a
                href="#comment-check"
                className="inline-flex items-center gap-2 rounded-full bg-[#294B45] px-7 py-4 font-bold text-white transition hover:bg-[#3C655B]"
              >
                Coba Comment Check
                <ArrowRight size={18} />
              </a>
            </div>
          </div>

          {/* HERO CARD */}
          <div className="mx-auto w-full max-w-md">
            <div className="rounded-[2rem] border border-[#E3E8DF] bg-white p-8 shadow-xl">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold tracking-widest text-[#8BA58A]">
                    YOUR DIGITAL SPACE
                  </p>

                  <h2 className="mt-2 text-2xl font-extrabold text-[#294B45]">
                    Choose Kindness!
                  </h2>
                </div>

                <div className="rounded-2xl bg-[#E5EDE2] p-3 text-[#42634F]">
                  <Heart size={28} />
                </div>
              </div>

              <div className="mt-8 space-y-4">
                {[
                  {
                    title: 'Think Before You Speak',
                    description:
                      'Periksa komentarmu sebelum membagikannya.',
                    href: '#comment-check',
                    icon: <Lightbulb />,
                  },
                  {
                    title: 'Choose Better Words',
                    description:
                      'Ubah kata-katamu menjadi lebih baik dan positif.',
                    href: '#rewrite',
                    icon: <Heart />,
                  },
                  {
                    title: 'Be a Comment Detective',
                    description:
                      'Asah kemampuanmu melalui permainan etika digital.',
                    href: '#game',
                    icon: <Sparkles />,
                  },
                ].map((item) => (
                  <a
                    key={item.title}
                    href={item.href}
                    className="flex items-center gap-4 rounded-2xl bg-[#F7F5ED] p-4 transition hover:-translate-y-1 hover:bg-[#E5EDE2] hover:shadow-md"
                  >
                    <div className="shrink-0 rounded-xl bg-[#E5EDE2] p-3 text-[#42634F]">
                      {item.icon}
                    </div>

                    <div>
                      <p className="font-bold text-[#294B45]">
                        {item.title}
                      </p>

                      <p className="text-xs leading-5 text-[#7B857D]">
                        {item.description}
                      </p>
                    </div>
                  </a>
                ))}
              </div>

              <div className="mt-6 rounded-2xl bg-[#294B45] p-5 text-center">
                <p className="text-sm text-[#D4E1D1]">
                  Always remember
                </p>

                <p className="mt-1 text-xl font-extrabold text-white">
                  Words Matter.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="bg-white px-6 py-20 md:px-12">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-[#8BA58A]">
              About Us
            </p>

            <h2 className="mt-4 text-3xl font-extrabold text-[#294B45] md:text-4xl">
              Get to Know COMMENTWISE
            </h2>

            <p className="mt-6 leading-8 text-[#68746C]">
              COMMENTWISE adalah platform edukasi interaktif yang membantu
              pengguna memahami pentingnya etika dalam berkomunikasi di dunia
              digital.
            </p>

            <p className="mt-4 leading-8 text-[#68746C]">
              Melalui berbagai aktivitas pembelajaran, pengguna diajak untuk
              lebih bijak dalam menyampaikan pendapat serta menghargai orang
              lain di ruang digital.
            </p>
          </div>

          <div className="rounded-[2rem] bg-[#E5EDE2] p-8 md:p-10">
            <div className="inline-flex rounded-2xl bg-white p-4 text-[#42634F]">
              <Heart size={30} />
            </div>

            <h3 className="mt-6 text-2xl font-extrabold text-[#294B45]">
              Our Purpose
            </h3>

            <p className="mt-4 leading-8 text-[#607267]">
              Menciptakan lingkungan digital yang lebih aman, nyaman, dan
              saling menghargai dengan membangun kebiasaan berkomentar secara
              bijak dan bertanggung jawab.
            </p>

            <p className="mt-6 font-bold italic text-[#42634F]">
              “Think Before You Comment.”
            </p>
          </div>
        </div>
      </section>

      {/* COMMENT CHECK */}
      <CommentCheckSection
        externalDraft={checkDraft}
        externalTrigger={checkTrigger}
        onSendToRewrite={handleSendToRewrite}
      />

      {/* REWRITE IT */}
      <RewriteItSection
        externalDraft={rewriteDraft}
        externalTrigger={rewriteTrigger}
        onSendToCheck={handleSendToCheck}
      />

      {/* GAME CORNER */}
      <section id="game" className="bg-white px-6 py-16 md:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="overflow-hidden rounded-[2rem] bg-[#294B45] p-8 md:p-14">
            <div className="grid items-center gap-10 md:grid-cols-2">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-[#D4E1D1]">
                  <Gamepad2 size={18} />
                  Game Corner
                </div>

                <h2 className="mt-6 text-3xl font-extrabold text-white md:text-5xl">
                  Learn, Play, and Be Wise!
                </h2>

                <p className="mt-5 leading-8 text-[#D4E1D1]">
                  Belajar etika digital tidak harus membosankan! Yuk, tantang
                  dirimu melalui permainan interaktif dan jadilah detektif
                  komentar yang bijak.
                </p>

                <div className="mt-8 rounded-3xl bg-white/10 p-6">
                  <h3 className="text-xl font-extrabold text-white">
                    Ready to Be a Comment Detective?
                  </h3>

                  <p className="mt-3 leading-7 text-[#D4E1D1]">
                    Hadapi berbagai kasus di dunia digital, kumpulkan
                    petunjuk, analisis situasi, dan tentukan tindakan terbaik
                    dalam menghadapi komentar.
                  </p>

                  <div className="mt-5 space-y-3 text-sm text-[#E5EDE2]">
                    <div className="flex items-center gap-3">
                      <ShieldCheck size={18} />
                      Temukan petunjuk dari setiap kasus.
                    </div>

                    <div className="flex items-center gap-3">
                      <Lightbulb size={18} />
                      Asah kemampuan berpikir kritis.
                    </div>

                    <div className="flex items-center gap-3">
                      <Sparkles size={18} />
                      Selesaikan tantangan dan raih skor terbaik!
                    </div>
                  </div>

                  <button
                    onClick={onStart}
                    className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#E8B69D] px-7 py-4 font-bold text-[#294B45] transition hover:bg-[#F1C9B4]"
                  >
                    <Gamepad2 size={19} />
                    Mulai Petualangan
                    <ArrowRight size={18} />
                  </button>
                </div>

                <p className="mt-6 text-sm font-semibold italic text-[#D4E1D1]">
                  Think smart. Investigate wisely. Comment kindly.
                </p>
              </div>

              <div className="flex justify-center">
                <div className="flex h-64 w-64 items-center justify-center rounded-full bg-[#3C655B] md:h-80 md:w-80">
                  <div className="flex h-44 w-44 items-center justify-center rounded-[2.5rem] bg-[#E5EDE2] text-[#294B45] shadow-xl md:h-56 md:w-56">
                    <Gamepad2 size={110} strokeWidth={1.5} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#223D38] px-6 py-10 text-white md:px-12">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="text-2xl font-extrabold">
              COMMENTWISE<span className="text-[#E8B69D]">.</span>
            </h2>

            <p className="mt-2 text-sm text-[#C3D1C2]">
              Think Before You Comment.
            </p>
          </div>

          <div className="flex flex-wrap gap-6 text-sm text-[#D4E1D1]">
            <a href="#home" className="transition hover:text-white">
              Home
            </a>

            <a href="#about" className="transition hover:text-white">
              About
            </a>

            <a href="#comment-check" className="transition hover:text-white">
              Comment Check
            </a>

            <a href="#rewrite" className="transition hover:text-white">
              Rewrite It
            </a>

            <a href="#game" className="transition hover:text-white">
              Game
            </a>
          </div>
        </div>

        <div className="mx-auto mt-8 max-w-7xl border-t border-white/15 pt-6 text-center text-xs text-[#AFC0B1]">
          © {new Date().getFullYear()} COMMENTWISE. All rights reserved.
        </div>
      </footer>
    </div>
  );
}