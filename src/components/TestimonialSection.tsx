"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TESTIMONIALS } from "@/data/clinicData";

gsap.registerPlugin(ScrollTrigger);

export default function TestimonialSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const quoteRef = useRef<HTMLDivElement>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const activeTestimonial = TESTIMONIALS[testimonialIdx];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".testimonial-reveal", {
        y: 28,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 92%",
          end: "bottom 8%",
          toggleActions: "play reset play reset",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const cycleTestimonial = useCallback(
    (dir: number) => {
      const next =
        (testimonialIdx + dir + TESTIMONIALS.length) % TESTIMONIALS.length;
      if (quoteRef.current) {
        gsap.fromTo(
          quoteRef.current,
          { opacity: 0.15, x: dir > 0 ? 28 : -28 },
          {
            opacity: 1,
            x: 0,
            duration: 0.5,
            ease: "power2.out",
            clearProps: "opacity,transform",
          }
        );
      }
      setTestimonialIdx(next);
    },
    [testimonialIdx]
  );

  // Auto-running cyclic feedback carousel
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      cycleTestimonial(1);
    }, 5000);
    return () => clearInterval(timer);
  }, [isPaused, cycleTestimonial]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStartRef.current) return;
    const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
    const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
    touchStartRef.current = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      cycleTestimonial(dx < 0 ? 1 : -1);
    }
  };

  return (
    <section
      ref={sectionRef}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="touch-pan-y select-none border-t border-[#e8ecea] bg-white px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px]">
        <div className="testimonial-reveal flex items-center justify-between gap-4">
          <span className="inline-flex items-center rounded-full border border-[#e2e8e5] bg-[#f7f9f8] px-4 py-1.5 text-[12px] font-medium text-[#3b4440]">
            Testimonial
          </span>
        </div>

        {/* Quote Mark */}
        <div className="testimonial-reveal mt-8 select-none text-6xl font-bold leading-none text-[#bcebd8]">
          &ldquo;
        </div>

        <div ref={quoteRef} className="testimonial-reveal mt-3 max-w-4xl">
          <blockquote className="text-[24px] font-medium leading-[1.28] tracking-[-0.02em] sm:text-4xl sm:leading-[1.22] lg:text-[42px]">
            <span className="text-[#141816]">
              {activeTestimonial.quoteHighlight}{" "}
            </span>
            <span className="text-[#96a09b]">
              {activeTestimonial.quoteMuted}
            </span>
          </blockquote>
        </div>

        <div className="testimonial-reveal mt-8 flex items-end justify-between gap-4 sm:mt-10 sm:gap-6">
          <div>
            <p className="text-[13.5px] font-medium text-[#141816]">
              {activeTestimonial.author}{" "}
              <span className="text-[#6b7570]">
                — {activeTestimonial.role}
              </span>
            </p>
          </div>

          <div className="flex flex-col items-end gap-2">
            <div className="flex items-center gap-2.5 sm:gap-3">
              <img
                src="/images/dr-adam-nadaf.jpg"
                alt="Dr. Adam Farid Nadaf"
                className="h-14 w-14 rounded-xl object-cover object-top shadow-xs sm:h-20 sm:w-20 sm:rounded-2xl"
              />
              <img
                src="/images/patient-meera.jpg"
                alt="Recovered patient"
                className="h-14 w-14 rounded-xl object-cover object-top shadow-xs sm:h-20 sm:w-20 sm:rounded-2xl"
              />
            </div>
            <div className="flex w-full items-center justify-between text-[11px] font-medium text-[#7b8580]">
              <span>Happy Patients</span>
              <span>{activeTestimonial.year}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
