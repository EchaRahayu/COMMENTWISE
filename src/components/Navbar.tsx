import { useState } from "react";
import { Menu, X, MessageCircle, ArrowRight } from "lucide-react";

interface NavbarProps {
  onStart?: () => void;
}

export default function Navbar(_props: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Comment Check", href: "#comment-check" },
    { name: "Rewrite It", href: "#rewrite" },
    { name: "Game", href: "#game" },
  ];

  return (
    <nav className="sticky top-0 z-50 border-b border-[#E5EDE2] bg-[#F7F5ED]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-12">

        {/* LOGO */}
        <a href="#home" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#294B45] text-white">
            <MessageCircle size={23} />
          </div>

          <div>
            <h1 className="text-xl font-extrabold tracking-wide text-[#294B45]">
              COMMENTWISE<span className="text-[#E8B69D]">.</span>
            </h1>
            <p className="text-[9px] font-semibold tracking-[2px] text-[#68746C]">
              THINK BEFORE YOU COMMENT
            </p>
          </div>
        </a>

        {/* DESKTOP MENU */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-semibold text-[#68746C] transition hover:text-[#294B45]"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* DESKTOP BUTTON */}
        <a
          href="#comment-check"
          className="hidden items-center gap-2 rounded-full bg-[#294B45] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#42634F] md:inline-flex"
        >
          Coba Sekarang
          <ArrowRight size={17} />
        </a>

        {/* MOBILE BUTTON */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="rounded-xl p-2 text-[#294B45] transition hover:bg-[#E5EDE2] md:hidden"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* MOBILE MENU */}
      {isOpen && (
        <div className="border-t border-[#E5EDE2] bg-[#F7F5ED] px-6 py-5 md:hidden">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="font-semibold text-[#68746C] transition hover:text-[#294B45]"
              >
                {link.name}
              </a>
            ))}

            <a
              href="#comment-check"
              onClick={() => setIsOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#294B45] px-5 py-3 font-bold text-white"
            >
              Coba Sekarang
              <ArrowRight size={17} />
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}