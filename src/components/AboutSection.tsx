"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, CheckCircle2, Star } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface AboutSectionProps {
  onBookClick: () => void;
}

export default function AboutSection({ onBookClick }: AboutSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".about-left-item", {
        x: -32,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 90%",
          end: "bottom 8%",
          toggleActions: "play reset play reset",
        },
      });

      gsap.from(".about-right-card", {
        x: 36,
        opacity: 0,
        duration: 0.85,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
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
      id="about"
      ref={sectionRef}
      className="bg-[#f6f8f7] px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mx-auto grid max-w-[1360px] grid-cols-1 items-center gap-12 lg:grid-cols-12">
        {/* Left Copy */}
        <div className="lg:col-span-5">
          <span className="about-left-item inline-flex items-center rounded-full bg-[#e5f6ee] px-4 py-1.5 text-[12px] font-medium text-[#0c7a55]">
            About Us
          </span>

          <h2 className="about-left-item mt-5 text-3xl font-semibold leading-[1.15] tracking-[-0.02em] text-[#141816] sm:text-4xl lg:text-[42px]">
            Dr. Adam Farid Nadaf
            <span className="block text-[#8c9691]">
              25 Years of Homoeopathic Practice
            </span>
          </h2>

          <p className="about-left-item mt-5 max-w-md text-[14.5px] leading-relaxed text-[#5c6662]">
            Dr. Adam Farid Nadaf is an experienced Homoeopathic Practitioner
            with 25 years of experience in Homoeopathic practice—specializing in
            Liver Cirrhosis, Kidney Failure, Acute Renal Failure (ARF), and
            individualized treatment.
          </p>

          <div className="about-left-item mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onBookClick}
              className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#10b981] py-2 pl-5 pr-2 text-[13.5px] font-semibold text-white shadow-sm transition-all duration-300 hover:bg-[#059669]"
            >
              <span>Book Consultation</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#10b981] transition-transform duration-300 group-hover:translate-x-0.5">
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </button>

            <Link
              href="/about"
              className="inline-flex items-center rounded-full border border-[#dce3df] bg-white px-5 py-2.5 text-[13.5px] font-medium text-[#141816] transition hover:border-[#10b981] hover:text-[#0c7a55]"
            >
              Doctor Profile
            </Link>
          </div>
        </div>

        {/* Right Card: Dr. Adam Farid Nadaf Profile & Specialities */}
        <div className="about-right-card lg:col-span-7">
          <div className="rounded-[26px] border border-[#e3e8e5] bg-white p-6 shadow-[0_20px_55px_-22px_rgba(16,24,20,0.12)] sm:p-7">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <img
                  src="/images/dr-adam-nadaf.jpg"
                  alt="Dr. Adam Farid Nadaf"
                  className="h-14 w-14 rounded-2xl border-2 border-[#e5f6ee] object-cover object-top shadow-xs"
                />
                <div>
                  <h3 className="text-lg font-semibold text-[#141816] sm:text-xl">
                    Dr. Adam Farid Nadaf
                  </h3>
                  <p className="mt-0.5 text-[13px] font-medium text-[#6b7570]">
                    Homoeopathic Practitioner • 25 Years Experience
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 text-[13px]">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                <span className="font-semibold text-[#141816]">4.9</span>
                <span className="text-[#78827d]">[Verified Care]</span>
              </div>
            </div>

            <p className="mt-4 text-[13.5px] text-[#4c5652]">
              Dedicated Homoeopathic consultation and individualized treatment
              for chronic and complex conditions.
            </p>

            {/* Clean Clinic Photo */}
            <div className="group relative mt-4 overflow-hidden rounded-2xl bg-[#eef2f0]">
              <img
                src="/images/dr-adam-clinic.jpg"
                alt="Dr. Adam Farid Nadaf consulting at Shifa Homoeopathic Clinic"
                className="h-[280px] w-full object-cover object-[center_35%] transition-transform duration-700 group-hover:scale-[1.03] sm:h-[340px]"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/45 to-transparent" />
              <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-white/92 px-3.5 py-1.5 text-[12px] font-medium text-[#141816] backdrop-blur-md">
                  Call / WhatsApp: 9860807780
                </span>
                <span className="rounded-full bg-[#10b981] px-3.5 py-1.5 text-[12px] font-semibold text-white">
                  25 Years Clinical Legacy
                </span>
              </div>
            </div>

            {/* 3 Speciality Pillars */}
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {[
                "Liver Cirrhosis",
                "Kidney Failure",
                "Acute Renal Failure (ARF)",
              ].map((pillar) => (
                <div
                  key={pillar}
                  className="flex items-center gap-2 rounded-xl bg-[#f7f9f8] px-3.5 py-2.5 text-[12.5px] font-medium text-[#2c3531]"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#10b981]" />
                  <span>{pillar}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
