"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function WhyChooseSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Bento cards stagger
      gsap.from(".why-card", {
        y: 42,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".why-bento-grid",
          start: "top 92%",
          end: "bottom 8%",
          toggleActions: "play reset play reset",
        },
      });

      // 96% counter animation
      const counterEl = document.querySelector(".why-96-counter");
      if (counterEl) {
        const obj = { val: 0 };
        gsap.to(obj, {
          val: 96,
          duration: 1.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".why-bento-grid",
            start: "top 90%",
            end: "bottom 8%",
            toggleActions: "restart none restart none",
          },
          onUpdate: () => {
            counterEl.textContent = `${Math.round(obj.val)}%`;
          },
        });
      }

      // 3-month recovery bars growing upward
      gsap.from(".relief-bar", {
        scaleY: 0,
        transformOrigin: "bottom center",
        duration: 0.8,
        stagger: 0.16,
        ease: "back.out(1.3)",
        scrollTrigger: {
          trigger: ".why-bento-grid",
          start: "top 90%",
          end: "bottom 8%",
          toggleActions: "play reset play reset",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-[#f6f8f7] px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px]">
        <span className="inline-flex items-center rounded-full border border-[#e2e8e5] bg-white px-4 py-1.5 text-[12px] font-medium text-[#3b4440]">
          Why Choose Us
        </span>

        <div className="mt-5 flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-3xl font-semibold leading-[1.14] tracking-[-0.02em] text-[#141816] sm:text-4xl lg:text-[42px]">
            Why Choose
            <br />
            Dr. Adam Farid Nadaf?
          </h2>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              aria-label="Previous highlight"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#e2e7e4] bg-white text-[#141816] shadow-xs transition hover:border-[#10b981] hover:text-[#10b981]"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Next highlight"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#10b981] text-white shadow-sm transition hover:bg-[#059669]"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* 4-Column Bento Cards (2x2 on mobile to match desktop bento proportions) */}
        <div className="why-bento-grid mt-8 grid grid-cols-2 gap-3.5 sm:mt-10 sm:gap-5 lg:grid-cols-4">
          {/* Card 1: 100% Natural Remedies */}
          <div className="why-card group relative h-[230px] overflow-hidden rounded-[20px] bg-[#dfe5e1] shadow-sm sm:h-[320px] sm:rounded-[24px]">
            <img
              src="/images/remedies-bottles.jpg"
              alt="100% Natural Remedies"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute inset-x-3.5 bottom-3.5 text-white sm:inset-x-5 sm:bottom-5">
              <h3 className="text-[13.5px] font-semibold leading-snug sm:text-[17px]">
                100% Natural Remedies
              </h3>
              <p className="mt-1 text-[11px] leading-snug text-white/85 sm:text-[12.5px]">
                Safe, non-toxic, and gentle healing.
              </p>
            </div>
          </div>

          {/* Card 2: Solid Emerald Holistic Care */}
          <div className="why-card flex h-[230px] flex-col justify-between rounded-[20px] bg-[#10b981] p-4 text-white shadow-[0_18px_40px_-16px_rgba(16,185,129,0.5)] transition-transform duration-300 hover:-translate-y-1 sm:h-[320px] sm:rounded-[24px] sm:p-6">
            <div>
              <span className="inline-flex rounded-full bg-white px-2.5 py-0.5 text-[10.5px] font-semibold text-[#0c7a55] sm:px-3.5 sm:py-1 sm:text-[11.5px]">
                25 Years Experience
              </span>

              <div className="mt-3 flex flex-wrap items-center gap-2 sm:mt-5 sm:gap-3">
                <div className="flex -space-x-2">
                  {[
                    "/images/dr-adam-nadaf.jpg",
                    "/images/patient-rohan.jpg",
                    "/images/patient-meera.jpg",
                  ].map((src, idx) => (
                    <img
                      key={idx}
                      src={src}
                      alt="Care team"
                      className="h-6 w-6 rounded-full border-2 border-[#10b981] object-cover sm:h-7 sm:w-7"
                    />
                  ))}
                </div>
                <span className="text-[10.5px] font-medium text-white/95 sm:text-[12px]">
                  5k+ patients cared
                </span>
              </div>
            </div>

            <p className="text-[13px] font-medium leading-snug text-white sm:text-[17px]">
              Individualized Homoeopathic treatment for complex &amp; chronic diseases.
            </p>
          </div>

          {/* Card 3: Dr. Adam Farid Nadaf Portrait */}
          <div className="why-card group relative h-[230px] overflow-hidden rounded-[20px] bg-[#dfe5e1] shadow-sm sm:h-[320px] sm:rounded-[24px]">
            <img
              src="/images/dr-adam-nadaf.jpg"
              alt="Dr. Adam Farid Nadaf"
              className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
            />
          </div>

          {/* Card 4: 96% Long-Term Relief Rate */}
          <div className="why-card flex h-[230px] flex-col justify-between rounded-[20px] border border-[#e4e9e6] bg-white p-4 shadow-sm transition-transform duration-300 hover:-translate-y-1 sm:h-[320px] sm:rounded-[24px] sm:p-6">
            <div>
              <div className="why-96-counter text-[30px] font-semibold leading-none tracking-tight text-[#141816] sm:text-[42px]">
                0%
              </div>
              <p className="mt-1.5 text-[11px] font-medium text-[#636e69] sm:mt-2 sm:text-[12.5px]">
                Long-Term Relief Rate
              </p>
            </div>

            {/* 3-Month Bar Chart */}
            <div className="grid grid-cols-3 items-end gap-2 pt-2 sm:gap-3 sm:pt-4">
              <div className="flex flex-col items-center gap-1.5 sm:gap-2">
                <div className="relief-bar h-12 w-full rounded-xl bg-[#bcebd8] sm:h-20 sm:rounded-2xl" />
                <span className="text-[10px] font-medium text-[#6b7570] sm:text-[11px]">
                  Mo 1
                </span>
              </div>
              <div className="flex flex-col items-center gap-1.5 sm:gap-2">
                <div className="relief-bar h-16 w-full rounded-xl bg-[#55cea0] sm:h-28 sm:rounded-2xl" />
                <span className="text-[10px] font-medium text-[#6b7570] sm:text-[11px]">
                  Mo 2
                </span>
              </div>
              <div className="flex flex-col items-center gap-1.5 sm:gap-2">
                <div className="relief-bar h-22 w-full rounded-xl bg-[#10b981] sm:h-36 sm:rounded-2xl" />
                <span className="text-[10px] font-medium text-[#6b7570] sm:text-[11px]">
                  Mo 3
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
