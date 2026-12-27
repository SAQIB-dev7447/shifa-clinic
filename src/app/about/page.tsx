"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowRight, Award, HeartHandshake, ShieldCheck } from "lucide-react";
import SiteNavbar from "@/components/SiteNavbar";
import FooterSection from "@/components/FooterSection";
import { BookingModal } from "@/components/ClinicModals";

export default function AboutPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const [bookingOpen, setBookingOpen] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".ab-animate", {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "opacity,transform",
      });
    }, pageRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={pageRef} className="min-h-screen bg-white text-[#141816]">
      <SiteNavbar onBookClick={() => setBookingOpen(true)} />

      {/* Intro Split */}
      <section className="bg-[#f6f8f7] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="ab-animate inline-flex rounded-full bg-[#e5f6ee] px-4 py-1.5 text-[12px] font-medium text-[#0c7a55]">
              Shifa Homoeopathic Clinic
            </span>
            <h1 className="ab-animate mt-4 text-3xl font-semibold leading-[1.14] tracking-[-0.02em] text-[#141816] sm:text-5xl">
              Dr. Adam Farid Nadaf{" "}
              <span className="text-[#8c9691]">25 Years of Practice</span>
            </h1>
            <p className="ab-animate mt-5 text-[15px] leading-relaxed text-[#5c6662]">
              Dr. Adam Farid Nadaf is an experienced Homoeopathic Practitioner
              with 25 years of experience in Homoeopathic practice, dedicated to
              individualized care for Liver Cirrhosis, Kidney Failure, Acute
              Renal Failure (ARF), and chronic diseases.
            </p>
            <div className="ab-animate mt-7">
              <button
                type="button"
                onClick={() => setBookingOpen(true)}
                className="group inline-flex cursor-pointer items-center gap-3 rounded-full bg-[#10b981] py-2 pl-5 pr-2 text-[13.5px] font-semibold text-white shadow-sm transition hover:bg-[#059669]"
              >
                <span>Schedule a Consultation</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#10b981]">
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </button>
            </div>
          </div>

          <div className="ab-animate lg:col-span-6">
            <div className="overflow-hidden rounded-[26px] border border-[#e3e8e5] bg-white p-3 shadow-sm">
              <img
                src="/images/dr-adam-clinic.jpg"
                alt="Dr. Adam Farid Nadaf at Shifa Homoeopathic Clinic"
                className="h-[360px] w-full rounded-2xl object-cover object-[center_35%] sm:h-[440px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="px-3 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="mx-auto grid max-w-[1360px] grid-cols-2 gap-3.5 sm:gap-6 md:grid-cols-3">
          {[
            {
              icon: ShieldCheck,
              title: "Pure & Non-Toxic Remedies",
              desc: "All mother tinctures and micro-globules are sourced from GMP-certified classical homeopathic pharmacies.",
            },
            {
              icon: HeartHandshake,
              title: "45-Minute Case Taking",
              desc: "We listen deeply to physical, emotional, and sleep patterns before selecting your individualized remedy.",
            },
            {
              icon: Award,
              title: "5,000+ Chronic Recoveries",
              desc: "Backed by a 98% patient satisfaction score and 4.9★ verified rating across 1,200+ reviews.",
            },
          ].map((val, idx) => {
            const Icon = val.icon;
            return (
              <div
                key={val.title}
                className={`ab-animate rounded-2xl border border-[#e6ebe8] bg-white p-4 shadow-xs sm:p-6 ${
                  idx === 2 ? "col-span-2 md:col-span-1" : ""
                }`}
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#eefaf4] text-[#10b981] sm:h-11 sm:w-11 sm:rounded-2xl">
                  <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                </span>
                <h2 className="mt-3 text-[14.5px] font-semibold text-[#141816] sm:mt-4 sm:text-lg">
                  {val.title}
                </h2>
                <p className="mt-1.5 text-[12px] leading-relaxed text-[#5c6662] sm:mt-2 sm:text-[13.5px]">
                  {val.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <FooterSection />
      <BookingModal open={bookingOpen} onClose={() => setBookingOpen(false)} />
    </div>
  );
}
