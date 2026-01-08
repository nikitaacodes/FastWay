"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="text-white w-full px-6 md:px-20 py-4 flex justify-between items-center relative">
      
      {/* Logo always on left */}
      <Image src="/Logo.svg" alt="logo" width={100} height={80} priority />

      {/* Blank menu button always on right in mobile */}
      <button onClick={() => setOpen(!open)} className="md:hidden w-7 h-7">
       <Image src="/List.svg" alt="logo" width={24} height={24} priority />

      </button>

      {/* Desktop middle links */}
      <div className="hidden md:flex gap-6 absolute left-1/2 -translate-x-1/2">
        <Link href="/" className="text-[16px] font-medium">Home</Link>
        <Link href="/solutions" className="text-[16px] font-medium">Solutions</Link>
        <Link href="/integration" className="text-[16px] font-medium">Integration</Link>
        <Link href="/pricing" className="text-[16px] font-medium">Pricing</Link>
        <Link href="/resources" className="text-[16px] font-medium">Resources</Link>
      </div>

      {/* Desktop right section */}
      <div className="hidden md:flex items-center gap-6">
        <Link href="/login" className="text-[16px] font-medium">Login</Link>
        <button className="primary font-medium text-[14px] px-3.5 py-2.5 rounded-lg">
          Get Started
        </button>
      </div>

      {/* Mobile dropdown drawer */}
      {open && (
        <div className="absolute top-full left-0 w-full bg-[#0a1b2d] flex flex-col items-center gap-5 py-6 md:hidden">
          <Link href="/" onClick={() => setOpen(false)}>Home</Link>
          <Link href="/solutions" onClick={() => setOpen(false)}>Solutions</Link>
          <Link href="/integration" onClick={() => setOpen(false)}>Integration</Link>
          <Link href="/pricing" onClick={() => setOpen(false)}>Pricing</Link>
          <Link href="/resources" onClick={() => setOpen(false)}>Resources</Link>
          <Link href="/login" onClick={() => setOpen(false)}>Login</Link>
          <button className="primary px-3.5 py-2.5 rounded-lg" onClick={() => setOpen(false)}>
            Get Started
          </button>
        </div>
      )}

    </nav>
  );
}
