"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowRight, CheckCircle2, Clock } from "lucide-react";
import SiteNavbar from "@/components/SiteNavbar";
import FooterSection from "@/components/FooterSection";
import { BookingModal } from "@/components/ClinicModals";
import { PROCESS_STEPS, TREATMENTS_DETAIL } from "@/data/clinicData";

export default function TreatmentsPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const [bookingOpen, setBookingOpen] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".tr-hero-animate", {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "opacity,transform",
      });
      gsap.from(".tr-card", {
        y: 30,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
        delay: 0.2,
        clearProps: "opacity,transform",
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={pageRef} className="min-h-screen bg-white text-[#141816]">
      <SiteNavbar onBookClick={() => setBookingOpen(true)} />

      {/* Page Header */}
      <section className="bg-[#f6f8f7] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-[1360px]">
          <span className="tr-hero-animate inline-flex rounded-full bg-[#e5f6ee] px-4 py-1.5 text-[12px] font-medium text-[#0c7a55]">
            Constitutional Care Plans
          </span>
          <h1 className="tr-hero-animate mt-4 max-w-3xl text-3xl font-semibold leading-[1.14] tracking-[-0.02em] text-[#141816] sm:text-5xl">
            Targeted Homeopathic Treatments{" "}
            <span className="text-[#8c9691]">for Lasting Relief</span>
          </h1>
          <p className="tr-hero-animate mt-4 max-w-2xl text-[15px] leading-relaxed text-[#5c6662]">
            Every remedy plan is individualized after a 45-minute case-taking,
            addressing chronic and recurring conditions gently without steroids,
            drowsiness, or chemical dependency.
          </p>
        </div>
      </section>

      {/* Treatments Grid */}
      <section className="px-3 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-20">
        <div className="mx-auto grid max-w-[1360px] grid-cols-2 gap-3.5 sm:gap-7 lg:grid-cols-3">
          {TREATMENTS_DETAIL.map((item) => (
            <article
              key={item.id}
              className="tr-card group flex flex-col justify-between overflow-hidden rounded-[18px] border border-[#e6ebe8] bg-white p-2.5 shadow-[0_12px_35px_-22px_rgba(16,24,20,0.14)] transition hover:-translate-y-1 sm:rounded-[24px] sm:p-4"
            >
              <div>
                <div className="relative overflow-hidden rounded-xl bg-[#eef2f0] sm:rounded-2xl">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-32 w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-52"
                  />
                  <span className="absolute left-2 top-2 rounded-full bg-white/92 px-2 py-0.5 text-[9.5px] font-semibold text-[#0c7a55] sm:left-3 sm:top-3 sm:px-3 sm:py-1 sm:text-[11px]">
                    {item.badge}
                  </span>
                </div>

                <div className="px-1 pt-3 sm:px-1.5 sm:pt-5">
                  <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-center sm:gap-2">
                    <h2 className="text-[14px] font-semibold leading-snug text-[#141816] sm:text-xl">
                      {item.title}
                    </h2>
                    <span className="inline-flex items-center gap-1 text-[10px] font-medium text-[#6b7570] sm:text-[11.5px]">
                      <Clock className="h-3 w-3 text-[#10b981] sm:h-3.5 sm:w-3.5" />
                      {item.duration}
                    </span>
                  </div>

                  <p className="mt-2 line-clamp-3 text-[11.5px] leading-relaxed text-[#5c6662] sm:line-clamp-none sm:mt-2.5 sm:text-[13.5px]">
                    {item.summary}
                  </p>

                  <div className="mt-3 hidden space-y-2 border-t border-[#edf1ef] pt-3 sm:block sm:mt-4 sm:pt-4">
                    {item.conditions.map((cond) => (
                      <div
                        key={cond}
                        className="flex items-center gap-2 text-[12.5px] font-medium text-[#2c3531]"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#10b981]" />
                        <span>{cond}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-3 px-0.5 pb-0.5 sm:mt-6 sm:px-1.5 sm:pb-1">
                <button
                  type="button"
                  onClick={() => setBookingOpen(true)}
                  className="group/btn inline-flex w-full cursor-pointer items-center justify-between rounded-full bg-[#f4f7f5] px-3 py-2 text-[11px] font-semibold text-[#141816] transition hover:bg-[#10b981] hover:text-white sm:px-4 sm:py-2.5 sm:text-[13px]"
                >
                  <span className="truncate">Start Plan</span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform group-hover/btn:translate-x-0.5 sm:h-4 sm:w-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 4-Step Clinical Process */}
      <section className="bg-[#f6f8f7] px-3 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-[1360px]">
          <span className="inline-flex rounded-full border border-[#e2e8e5] bg-white px-4 py-1.5 text-[12px] font-medium text-[#3b4440]">
            Our Methodology
          </span>
          <h2 className="mt-4 text-2xl font-semibold tracking-tight text-[#141816] sm:text-4xl">
            The 4-Step Constitutional Care Journey
          </h2>

          <div className="mt-8 grid grid-cols-2 gap-3.5 sm:mt-10 sm:gap-5 lg:grid-cols-4">
            {PROCESS_STEPS.map((step, idx) => (
              <div
                key={step.label}
                className="rounded-2xl border border-[#e3e8e5] bg-white p-4 shadow-xs sm:p-6"
              >
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#eefaf4] text-[12px] font-semibold text-[#0c7a55] sm:h-8 sm:w-8 sm:text-[13px]">
                  0{idx + 1}
                </span>
                <h3 className="mt-3 text-[15px] font-semibold text-[#141816] sm:mt-4 sm:text-lg">
                  {step.label}
                </h3>
                <p className="mt-1.5 text-[12px] leading-relaxed text-[#5c6662] sm:mt-2 sm:text-[13.5px]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FooterSection />
      <BookingModal open={bookingOpen} onClose={() => setBookingOpen(false)} />
    </div>
  );
}
