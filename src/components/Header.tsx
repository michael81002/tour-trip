"use client";

import Link from "next/link";
import { useState } from "react";

const links = [
  ["Destinations", "/destinations"],
  ["Safaris", "/safaris"],
  ["Kilimanjaro", "/kilimanjaro"],
  ["Zanzibar", "/zanzibar"],
  ["Day Trips", "/day-trips"],
];

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="absolute inset-x-0 top-0 z-50 border-b border-white/20 text-white">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
        <Link href="/" className="flex flex-col leading-none" aria-label="Tanzania Tourism home">
          <span className="font-serif text-xl font-bold tracking-wide">TANZANIA</span>
          <span className="mt-1 text-[10px] tracking-[0.35em]">TOURISM</span>
        </Link>
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
          {links.map(([label, href]) => (
            <Link key={href} href={href} className="text-sm font-medium transition hover:text-[#C99A3B]">{label}</Link>
          ))}
          <Link href="/about" className="text-sm font-medium transition hover:text-[#C99A3B]">More</Link>
        </nav>
        <Link href="/booking" className="hidden rounded-sm bg-[#C99A3B] px-5 py-3 text-xs font-bold tracking-wider text-[#222] hover:bg-[#dab467] lg:block">
          BOOK NOW
        </Link>
        <button type="button" className="grid h-11 w-11 place-items-center rounded-sm border border-white/60 lg:hidden" aria-expanded={open} aria-label="Toggle menu" onClick={() => setOpen(!open)}>
          <span className="text-xl">{open ? "×" : "☰"}</span>
        </button>
      </div>
      {open && (
        <nav className="border-t border-white/20 bg-[#1F4D36] px-5 py-5 lg:hidden" aria-label="Mobile navigation">
          {links.map(([label, href]) => (
            <Link key={href} href={href} className="block border-b border-white/10 py-3 text-sm" onClick={() => setOpen(false)}>{label}</Link>
          ))}
          <Link href="/booking" className="mt-4 block rounded-sm bg-[#C99A3B] px-5 py-3 text-center text-xs font-bold text-[#222]">BOOK NOW</Link>
        </nav>
      )}
    </header>
  );
}
