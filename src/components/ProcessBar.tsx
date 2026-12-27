"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROCESS_STEPS } from "@/data/clinicData";

gsap.registerPlugin(ScrollTrigger);

export default function ProcessBar() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".process-fill", {
        scaleX: 0,
        transformOrigin: "left center",
        duration: 0.9,
        stagger: 0.14,
        ease: "power3.out",
        scrollTrigger: {
          trigger: barRef.current,
          start: "top 92%",
          end: "bottom 8%",
          toggleActions: "play reset play reset",
        },
      });
    }, barRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={barRef} className="px-4 pt-6 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-[1360px] grid-cols-2 gap-4 py-4 sm:grid-cols-4 sm:gap-6">
        {PROCESS_STEPS.map((step, index) => (
          <div key={step.label} className="flex items-center gap-3">
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#e6ebe8]">
              <div
                className={`process-fill h-full rounded-full ${
                  index === 0
                    ? "bg-[#9ca6a1]"
                    : index === 1
                      ? "bg-[#b4bdb8]"
                      : "bg-[#d4dcd8]"
                }`}
                style={{ width: `${step.progress}%` }}
              />
            </div>
            <span className="whitespace-nowrap text-[11.5px] font-medium text-[#4a5450]">
              {step.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
