"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/data/clinicData";

interface SiteNavbarProps {
  onBookClick: () => void;
}

export default function SiteNavbar({ onBookClick }: SiteNavbarProps) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#e6ebe8] bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link href="/" className="flex min-w-0 shrink items-center gap-1.5 text-[#141816] sm:gap-2.5">
          <img
            src="/images/clinic-logo.png"
            alt="Shifa Homoeopathic Clinic Logo"
            className="h-7 w-7 shrink-0 rounded-full border border-[#e3e8e5] bg-white object-contain p-0.5 shadow-xs sm:h-9 sm:w-9"
          />
          <span className="truncate whitespace-nowrap text-[14px] font-semibold tracking-tight sm:text-xl">
            Shifa Homoeopathic
          </span>
        </Link>

        {/* Desktop Pill Nav */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-1 rounded-full border border-[#e3e8e5] bg-[#f7f9f8] p-1 md:flex"
        >
          {NAV_LINKS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-4 py-1.5 text-[13px] font-medium transition-all duration-300 ${
                  isActive
                    ? "bg-[#10b981] text-white shadow-xs"
                    : "text-[#4a5450] hover:bg-white hover:text-[#141816]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right CTA & Mobile Menu Toggle */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          <button
            type="button"
            onClick={onBookClick}
            className="shrink-0 whitespace-nowrap cursor-pointer rounded-full bg-[#141816] px-3 py-1.5 text-[11.5px] font-semibold text-white shadow-xs transition hover:bg-[#10b981] sm:px-5 sm:py-2.5 sm:text-[13px]"
          >
            Book a Call
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#e2e7e4] bg-white text-[#141816] md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="border-t border-[#e6ebe8] bg-white px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`rounded-xl px-4 py-2.5 text-[13.5px] font-medium transition ${
                    isActive
                      ? "bg-[#10b981] text-white"
                      : "text-[#2c3531] hover:bg-[#f4f6f5]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
