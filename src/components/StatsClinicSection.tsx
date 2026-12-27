"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const SLOT_BARS = Array.from({ length: 15 }, (_, idx) => idx < 10);

export default function StatsClinicSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Small left photo + stat blocks
      gsap.from(".stats-left-item", {
        y: 30,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 90%",
          end: "bottom 8%",
          toggleActions: "play reset play reset",
        },
      });

      // Number counters
      const counters = gsap.utils.toArray<HTMLElement>(".stat-counter");
      counters.forEach((el) => {
        const target = parseFloat(el.dataset.target || "0");
        const decimals = parseInt(el.dataset.decimals || "0", 10);
        const suffix = el.dataset.suffix || "";
        const obj = { val: 0 };

        gsap.to(obj, {
          val: target,
          duration: 1.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 92%",
            end: "bottom 8%",
            toggleActions: "restart none restart none",
          },
          onUpdate: () => {
            el.textContent = `${obj.val.toFixed(decimals)}${suffix}`;
          },
        });
      });

      // Right clinic photo reveal
      gsap.from(".clinic-photo-wrap", {
        scale: 0.96,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".clinic-photo-wrap",
          start: "top 90%",
          end: "bottom 8%",
          toggleActions: "play reset play reset",
        },
      });

      // Floating metrics card
      gsap.from(".clinic-overlay-card", {
        y: 32,
        opacity: 0,
        duration: 0.8,
        delay: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".clinic-photo-wrap",
          start: "top 88%",
          end: "bottom 8%",
          toggleActions: "play reset play reset",
        },
      });

      // Staggered slot bars growing upward
      gsap.from(".slot-bar-pill", {
        scaleY: 0,
        transformOrigin: "bottom center",
        duration: 0.55,
        stagger: 0.04,
        ease: "back.out(1.4)",
        scrollTrigger: {
          trigger: ".clinic-overlay-card",
          start: "top 92%",
          end: "bottom 8%",
          toggleActions: "play reset play reset",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="treatments"
      ref={sectionRef}
      className="px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-20"
    >
      <div className="mx-auto grid max-w-[1360px] grid-cols-1 items-stretch gap-7 sm:gap-10 lg:grid-cols-12">
        {/* Left Column: Small Photo + Stacked Metrics */}
        <div className="flex flex-col justify-between gap-6 sm:gap-10 lg:col-span-4">
          <div className="stats-left-item overflow-hidden rounded-2xl border border-[#e6ebe8] bg-[#f7f9f8] shadow-sm">
            <img
              src="/images/remedies-bottles.jpg"
              alt="Amber homeopathic bottles and globules"
              className="h-44 w-full object-cover transition-transform duration-700 hover:scale-105 sm:h-52"
            />
          </div>

          <div className="grid grid-cols-3 gap-3 sm:gap-6 lg:grid-cols-1 lg:gap-7">
            <div className="stats-left-item">
              <div
                className="stat-counter text-3xl font-semibold tracking-tight text-[#141816] sm:text-[44px]"
                data-target="25"
                data-decimals="0"
                data-suffix="+"
              >
                0+
              </div>
              <p className="mt-1 text-[11.5px] font-medium text-[#636e69] sm:text-[13px]">
                Years of Practice
              </p>
            </div>

            <div className="stats-left-item">
              <div
                className="stat-counter text-3xl font-semibold tracking-tight text-[#141816] sm:text-[44px]"
                data-target="5"
                data-decimals="0"
                data-suffix="k+"
              >
                0k+
              </div>
              <p className="mt-1 text-[11.5px] font-medium text-[#636e69] sm:text-[13px]">
                Chronic Cases Healed
              </p>
            </div>

            <div className="stats-left-item">
              <div
                className="stat-counter text-3xl font-semibold tracking-tight text-[#141816] sm:text-[44px]"
                data-target="4.9"
                data-decimals="1"
                data-suffix="*"
              >
                0.0*
              </div>
              <p className="mt-1 text-[11.5px] font-medium text-[#636e69] sm:text-[13px]">
                Patient Rating
              </p>
            </div>
          </div>

          <p className="stats-left-item text-[13px] font-medium text-[#141816] sm:text-[13.5px]">
            25 Years of Homoeopathic Practice — Dr. Adam Farid Nadaf
          </p>
        </div>

        {/* Right Column: Clinic Apothecary Image + Floating Metrics Card */}
        <div className="clinic-photo-wrap relative overflow-hidden rounded-[22px] bg-[#edf1ef] shadow-[0_20px_60px_-24px_rgba(16,24,20,0.16)] sm:rounded-[28px] lg:col-span-8">
          <img
            src="/images/clinic-apothecary.jpg"
            alt="PranaHomeo minimalist clinic apothecary and consultation room"
            className="h-[400px] w-full object-cover sm:h-[540px] lg:h-[600px]"
          />

          {/* Overlaid Consultation Metrics Card */}
          <div className="clinic-overlay-card glass-card-light absolute bottom-3 left-3 right-3 rounded-2xl p-3.5 shadow-[0_18px_45px_-12px_rgba(16,24,20,0.2)] sm:bottom-5 sm:left-auto sm:right-5 sm:w-[375px] sm:p-6">
            <div className="grid grid-cols-2 divide-x divide-[#e7ece9]">
              <div className="pr-3 sm:pr-4">
                <p className="text-[11px] font-medium text-[#6f7a75] sm:text-[11.5px]">
                  Follow-Up Cycle
                </p>
                <div className="mt-1 flex items-baseline gap-1.5 sm:mt-1.5">
                  <span className="text-2xl font-semibold tracking-tight text-[#141816] sm:text-3xl">
                    4
                  </span>
                  <span className="text-[12px] font-medium text-[#5c6662] sm:text-[13px]">
                    Weeks
                  </span>
                </div>
              </div>

              <div className="pl-4 sm:pl-5">
                <p className="text-[11px] font-medium text-[#6f7a75] sm:text-[11.5px]">
                  Avg. Case-Taking
                </p>
                <div className="mt-1 flex items-baseline gap-1.5 sm:mt-1.5">
                  <span className="text-2xl font-semibold tracking-tight text-[#141816] sm:text-3xl">
                    45
                  </span>
                  <span className="text-[12px] font-medium text-[#5c6662] sm:text-[13px]">
                    Mins
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-3.5 border-t border-[#e7ece9] pt-3 sm:mt-5 sm:pt-4">
              <div className="flex items-center justify-between text-[11px] font-medium text-[#4a5450] sm:text-[12px]">
                <span>Today&apos;s Consultation Slots —</span>
                <span className="font-semibold text-[#141816]">70%</span>
              </div>

              <div
                className="mt-2.5 grid gap-1 sm:mt-3 sm:gap-1.5"
                style={{ gridTemplateColumns: "repeat(15, minmax(0, 1fr))" }}
              >
                {SLOT_BARS.map((filled, idx) => (
                  <div
                    key={idx}
                    className={`slot-bar-pill h-7 rounded-[4px] sm:h-9 sm:rounded-[5px] ${
                      filled ? "bg-[#10b981]" : "bg-[#dff3eb]"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
