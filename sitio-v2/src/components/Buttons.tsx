import type { ReactNode } from "react";

const Arrow = () => (
  <svg viewBox="0 0 16 16" aria-hidden className="size-4 transition-transform duration-300 ease-out-quint group-hover:translate-x-0.5">
    <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export function PrimaryButton({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-b from-[#d6c49f] to-gold px-6 py-3.5 text-[0.95rem] font-medium text-on-gold shadow-[0_8px_30px_-10px_rgb(184_160_121/0.6),inset_0_1px_0_rgb(255_255_255/0.35)] transition-[filter,transform] duration-300 hover:brightness-110 active:scale-[0.98]"
    >
      {children}
      <Arrow />
    </a>
  );
}

export function GhostLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      className="group relative inline-flex items-center gap-2 px-2 py-3.5 text-[0.95rem] text-ivory/90 transition-colors duration-300 hover:text-ivory"
    >
      <span className="relative">
        {children}
        <span className="absolute -bottom-1 left-0 h-px w-full origin-right scale-x-0 bg-gold/80 transition-transform duration-500 ease-out-quint group-hover:origin-left group-hover:scale-x-100" />
      </span>
    </a>
  );
}
