"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ArrowUpRight, Menu, Star, X } from "lucide-react";
import { HERO_SLIDES, HERO_TAGS, NAV_LINKS } from "@/data/clinicData";

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  onBookClick: () => void;
}

export default function HeroSection({ onBookClick }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);
  const floatingCardRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const currentSlide = HERO_SLIDES[activeIndex];

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > window.innerHeight * 0.65);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(".hero-nav-animate", {
        y: -24,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
      })
        .from(
          ".hero-headline-line",
          {
            y: 48,
            opacity: 0,
            duration: 0.85,
            stagger: 0.12,
          },
          "-=0.45"
        )
        .from(
          ".hero-sub-animate",
          {
            y: 24,
            opacity: 0,
            duration: 0.7,
            stagger: 0.1,
          },
          "-=0.45"
        )
        .from(
          floatingCardRef.current,
          {
            y: 32,
            scale: 0.94,
            opacity: 0,
            duration: 0.8,
          },
          "-=0.4"
        )
        .from(
          ".hero-tag-pill",
          {
            y: 16,
            opacity: 0,
            duration: 0.5,
            stagger: 0.06,
          },
          "-=0.5"
        )
        .from(
          ".hero-bottom-bar",
          {
            opacity: 0,
            y: 12,
            duration: 0.6,
          },
          "-=0.3"
        );

      // Gentle ambient float on the remedies preview card
      gsap.to(floatingCardRef.current, {
        y: -7,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 1.1,
      });

      // Smooth overlap depth effect as next section slides over hero
      gsap.to(".hero-overlap-layer", {
        scale: 0.95,
        opacity: 0.55,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.6,
        },
      });

      // Subtle parallax on hero background image
      if (bgRef.current) {
        gsap.to(bgRef.current, {
          yPercent: 8,
          scale: 1.07,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const handleSlideChange = (nextIdx: number) => {
    const normalized = (nextIdx + HERO_SLIDES.length) % HERO_SLIDES.length;
    if (normalized === activeIndex) return;

    if (headlineRef.current) {
      gsap.fromTo(
        headlineRef.current,
        { opacity: 0.25, y: 12 },
        { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" }
      );
    }
    setActiveIndex(normalized);
  };

  return (
    <>
      {/* Fixed Top Navigation Bar that stays visible across all Home sections */}
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? "border-b border-[#e6ebe8] bg-white/92 shadow-xs backdrop-blur-md"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-2 px-4 py-3.5 sm:gap-4 sm:px-10 sm:py-4 lg:px-12">
          {/* Brand Logo */}
          <Link
            href="/"
            className={`hero-nav-animate flex min-w-0 shrink items-center gap-1.5 transition-colors sm:gap-2.5 ${
              isScrolled ? "text-[#141816]" : "text-white"
            }`}
          >
            <img
              src="/images/clinic-logo.png"
              alt="Shifa Homoeopathic Clinic Logo"
              className="h-7 w-7 shrink-0 rounded-full border border-white/40 bg-white/95 object-contain p-0.5 shadow-sm sm:h-9 sm:w-9"
            />
            <span className="truncate whitespace-nowrap text-[14px] font-semibold tracking-tight sm:text-xl">
              Shifa Homoeopathic
            </span>
          </Link>

          {/* Center Glass Pill Navigation */}
          <nav
            aria-label="Primary Navigation"
            className={`hero-nav-animate hidden items-center gap-1 rounded-full p-1.5 backdrop-blur-md transition-colors md:flex ${
              isScrolled
                ? "border border-[#e3e8e5] bg-[#f7f9f8]"
                : "border border-white/30 bg-white/18"
            }`}
          >
            {NAV_LINKS.map((item) => {
              const isActive = item.href === "/";
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`whitespace-nowrap rounded-full px-4 py-1.5 text-[13px] font-medium transition-all duration-300 ${
                    isActive
                      ? isScrolled
                        ? "bg-[#10b981] text-white shadow-xs"
                        : "bg-white text-[#141816] shadow-sm"
                      : isScrolled
                        ? "text-[#4a5450] hover:bg-white hover:text-[#141816]"
                        : "text-white/90 hover:bg-white/15 hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right CTA & Mobile Menu Toggle */}
          <div className="hero-nav-animate flex shrink-0 items-center gap-1.5 sm:gap-2.5">
            <button
              type="button"
              onClick={onBookClick}
              className={`shrink-0 whitespace-nowrap cursor-pointer rounded-full px-3 py-1.5 text-[11.5px] font-semibold shadow-sm transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] sm:px-5 sm:py-2.5 sm:text-[13px] ${
                isScrolled
                  ? "bg-[#141816] text-white hover:bg-[#10b981]"
                  : "bg-white text-[#141816] hover:bg-emerald-50"
              }`}
            >
              Book a Call
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className={`flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full backdrop-blur-md transition md:hidden ${
                isScrolled
                  ? "border border-[#e2e7e4] bg-white text-[#141816]"
                  : "border border-white/30 bg-white/20 text-white"
              }`}
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Glass Navigation Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile Navigation"
            className={`mx-4 mb-3 flex flex-col gap-1 rounded-2xl p-2 backdrop-blur-lg md:hidden ${
              isScrolled
                ? "border border-[#e3e8e5] bg-white/95 shadow-lg"
                : "border border-white/30 bg-[#1a221e]/85"
            }`}
          >
            {NAV_LINKS.map((item) => {
              const isActive = item.href === "/";
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`rounded-xl px-4 py-2.5 text-[13.5px] font-medium transition ${
                    isActive
                      ? isScrolled
                        ? "bg-[#10b981] text-white"
                        : "bg-white text-[#141816]"
                      : isScrolled
                        ? "text-[#2c3531] hover:bg-[#f4f6f5]"
                        : "text-white/90 hover:bg-white/15"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        )}
      </header>

      <section
        id="home"
        ref={heroRef}
        className="sticky top-0 z-0 w-full overflow-hidden bg-[#1a221e]"
      >
        <div className="hero-overlap-layer relative w-full overflow-hidden bg-[#b6bdb9] will-change-transform">
          {/* Background Image */}
          <div className="absolute inset-0 overflow-hidden">
            <img
              ref={bgRef}
              src={currentSlide.image}
              alt="Homeopathic doctor preparing natural remedies"
              className="h-full w-full object-cover object-[65%_center] will-change-transform sm:object-center"
            />
            {/* Subtle editorial vignette for crisp white text contrast */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#1f2924]/65 via-[#1f2924]/30 to-transparent sm:from-[#1f2924]/58 sm:via-[#1f2924]/25" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#161e1a]/65 via-transparent to-[#161e1a]/30 sm:from-[#161e1a]/55 sm:to-[#161e1a]/25" />
          </div>

          {/* Hero Inner Container */}
          <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1360px] flex-col justify-between px-5 pb-6 pt-24 sm:px-10 sm:pb-8 sm:pt-28 lg:px-12">

          {/* Main Hero Content */}
          <div className="my-auto grid grid-cols-1 items-end gap-5 py-6 sm:gap-8 sm:py-10 lg:grid-cols-12">
            {/* Left Column */}
            <div className="lg:col-span-6">
              <div ref={headlineRef}>
                <h1 className="text-[32px] font-semibold leading-[1.08] tracking-[-0.025em] text-white sm:text-5xl lg:text-[54px]">
                  <span className="hero-headline-line block">
                    {currentSlide.headlineTop}
                  </span>
                  <span className="hero-headline-line block pl-4 sm:pl-10">
                    {currentSlide.headlineBottom}
                  </span>
                </h1>

                <p className="hero-sub-animate mt-3.5 max-w-md text-[13.5px] leading-relaxed text-white/90 sm:mt-5 sm:text-[15px]">
                  {currentSlide.subtitle}
                </p>
              </div>

              <div className="hero-sub-animate mt-5 sm:mt-7">
                <button
                  type="button"
                  onClick={onBookClick}
                  className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-white py-1.5 pl-4 pr-1.5 text-[13px] font-semibold text-[#141816] shadow-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-xl active:scale-[0.98] sm:gap-3 sm:py-2 sm:pl-5 sm:pr-2 sm:text-[14px]"
                >
                  <span>Book a Consultation</span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#10b981] text-white transition-transform duration-300 group-hover:translate-x-0.5 sm:h-8 sm:w-8">
                    <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  </span>
                </button>
              </div>

              {/* Floating Glass Remedy Card */}
              <div
                ref={floatingCardRef}
                onClick={onBookClick}
                className="glass-card-dark group mt-6 w-[205px] cursor-pointer rounded-2xl p-2 text-white shadow-xl transition-transform duration-300 hover:scale-[1.02] sm:mt-9 sm:w-full sm:max-w-[235px] sm:p-2.5"
              >
                <div className="overflow-hidden rounded-xl">
                  <img
                    src="/images/remedies-bottles.jpg"
                    alt="Amber homeopathic bottles"
                    className="h-20 w-full object-cover transition-transform duration-500 group-hover:scale-105 sm:h-24"
                  />
                </div>
                <p className="mt-2 text-[11px] font-medium leading-snug text-white/95 sm:mt-2.5 sm:text-[12px]">
                  {currentSlide.cardTitle}
                </p>
                <div className="mt-1.5 flex items-center justify-between text-[10.5px] text-white/80 sm:mt-2 sm:text-[11px]">
                  <span className="flex items-center gap-1">
                    <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                    <strong className="font-semibold text-white">
                      {currentSlide.rating}
                    </strong>
                    <span>[Rating]</span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-white/85 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>
              </div>
            </div>

            {/* Right Column: Condition Tag Pills */}
            <div className="no-scrollbar flex w-full min-w-0 flex-nowrap gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:justify-start sm:gap-2.5 sm:overflow-visible sm:pb-0 lg:col-span-6 lg:justify-end">
              {HERO_TAGS.map((tag, idx) => {
                const isSelected = currentSlide.tag === tag;
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => handleSlideChange(idx)}
                    className={`hero-tag-pill shrink-0 cursor-pointer rounded-full px-3.5 py-1.5 text-[11.5px] font-medium transition-all duration-300 sm:px-4 sm:py-2 sm:text-[12.5px] ${
                      isSelected
                        ? "bg-white text-[#141816] shadow-md"
                        : "border border-white/30 bg-white/20 text-white backdrop-blur-md hover:bg-white/30"
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="hero-bottom-bar flex items-center justify-between gap-2 border-t border-white/25 pt-3.5 text-[11px] text-white/90 sm:gap-4 sm:pt-4 sm:text-[12.5px]">
            <span className="hidden sm:inline">Your Health Our Priority</span>

            <div className="flex items-center gap-3 font-medium">
              <button
                type="button"
                onClick={() => handleSlideChange(activeIndex - 1)}
                className="cursor-pointer text-white/75 transition hover:text-white"
              >
                Preview
              </button>
              <span className="tracking-wider text-white">
                0{activeIndex + 1}{" "}
                <span className="text-white/55">/ 0{HERO_SLIDES.length}</span>
              </span>
              <button
                type="button"
                onClick={() => handleSlideChange(activeIndex + 1)}
                className="cursor-pointer text-white/75 transition hover:text-white"
              >
                Next
              </button>
            </div>

            <a
              href="#about"
              className="text-white/90 transition hover:text-white"
            >
              Scroll for More
            </a>
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
