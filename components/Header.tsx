'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="border-b border-white/10 bg-harbor text-harbor-ink">
      <div className="container mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">
        {/* Logo */}
        <Link href="/" className="flex items-center group" aria-label="Plateforme Nevix, accueil">
          <div className="relative w-[92px] h-8 sm:w-[128px] sm:h-11">
            <Image
              src="/logoelvin.png"
              alt="Plateforme Nevix"
              fill
              className="object-contain object-left"
              priority
              sizes="128px"
            />
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Sections" className="hidden sm:flex items-center gap-5 text-sm font-semibold">
          <Link href="/#selection" className="hover:text-primary transition-colors">Classement</Link>
          <Link href="/#lecture" className="hidden lg:inline hover:text-primary transition-colors">Lecture</Link>
          <Link href="/#faq" className="hover:text-primary transition-colors">FAQ</Link>
          <span className="rounded-full border border-primary px-2 py-0.5 text-[11px] font-extrabold text-primary">18+</span>
        </nav>

        {/* Mobile Hamburger */}
        <button
          className="sm:hidden text-harbor-ink p-2"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Menu"
        >
          <div className="w-5 h-4 flex flex-col justify-between">
            <span className={`h-0.5 bg-primary transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-[7px]' : ''}`} />
            <span className={`h-0.5 bg-primary transition-all duration-300 ${isMenuOpen ? 'opacity-0' : ''}`} />
            <span className={`h-0.5 bg-primary transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-[7px]' : ''}`} />
          </div>
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="sm:hidden bg-harbor border-t border-white/10">
          <nav className="flex flex-col p-6 gap-4 text-sm font-semibold">
            <Link href="/#selection" onClick={() => setIsMenuOpen(false)} className="hover:text-primary transition-colors">Classement</Link>
            <Link href="/#lecture" onClick={() => setIsMenuOpen(false)} className="hover:text-primary transition-colors">Lecture</Link>
            <Link href="/#faq" onClick={() => setIsMenuOpen(false)} className="hover:text-primary transition-colors">FAQ</Link>
            <span className="self-start rounded-full border border-primary px-2 py-0.5 text-[11px] font-extrabold text-primary">18+</span>
          </nav>
        </div>
      )}
    </header>
  );
}
