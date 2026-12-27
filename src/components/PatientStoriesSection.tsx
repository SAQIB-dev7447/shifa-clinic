"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowRight, Play, Star } from "lucide-react";
import { VIDEO_STORIES, VideoStory } from "@/data/clinicData";

gsap.registerPlugin(ScrollTrigger);

interface PatientStoriesSectionProps {
  onPlayStory: (story: VideoStory) => void;
}

export default function PatientStoriesSection({
  onPlayStory,
}: PatientStoriesSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsGridRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const visibleStories = Array.from(
    { length: 3 },
    (_, i) => VIDEO_STORIES[(offset + i) % VIDEO_STORIES.length]
  );

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".stories-header-animate", {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 92%",
          end: "bottom 8%",
          toggleActions: "play reset play reset",
        },
      });

      gsap.from(".story-card-item", {
        y: 36,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: cardsGridRef.current,
          start: "top 92%",
          end: "bottom 8%",
          toggleActions: "play reset play reset",
        },
      });

      gsap.from(".stories-bottom-banner", {
        y: 24,
        opacity: 0,
        duration: 0.75,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".stories-bottom-banner",
          start: "top 95%",
          end: "bottom 5%",
          toggleActions: "play reset play reset",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const animateCardsTransition = useCallback((dir = 1) => {
    if (!cardsGridRef.current) return;
    gsap.fromTo(
      cardsGridRef.current.children,
      { x: dir > 0 ? 28 : -28, opacity: 0.2, scale: 0.98 },
      {
        x: 0,
        opacity: 1,
        scale: 1,
        duration: 0.5,
        stagger: 0.06,
        ease: "power2.out",
      }
    );
  }, []);

  const handleCycle = useCallback(
    (dir: number) => {
      setOffset(
        (prev) => (prev + dir + VIDEO_STORIES.length) % VIDEO_STORIES.length
      );
      requestAnimationFrame(() => animateCardsTransition(dir));
    },
    [animateCardsTransition]
  );

  // Auto-running cyclic carousel
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      handleCycle(1);
    }, 4500);
    return () => clearInterval(timer);
  }, [isPaused, handleCycle]);

  return (
    <section
      id="stories"
      ref={sectionRef}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px]">
        {/* Badge */}
        <span className="stories-header-animate inline-flex items-center rounded-full border border-[#d6efe4] bg-[#eefaf4] px-4 py-1.5 text-[12px] font-medium text-[#0c7a55]">
          Patient Video Stories
        </span>

        {/* Heading + Arrows */}
        <div className="stories-header-animate mt-5 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h2 className="text-3xl font-semibold leading-[1.14] tracking-[-0.02em] text-[#141816] sm:text-4xl lg:text-[42px]">
              Patient Recovery Stories
              <br />
              Real Healing With Homoeopathy
            </h2>
            <p className="mt-4 max-w-xl text-[14.5px] leading-relaxed text-[#5c6662]">
              Watch authentic patient recovery videos from Acute Renal Failure,
              Liver Cirrhosis, Kidney Failure, and Cancer care under Dr. Adam
              Farid Nadaf.
            </p>
          </div>

          <div className="flex items-center gap-2.5 self-start md:self-auto">
            <button
              type="button"
              onClick={() => handleCycle(-1)}
              aria-label="Previous stories"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#e2e7e4] bg-white text-[#141816] shadow-xs transition hover:border-[#10b981] hover:text-[#10b981]"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => handleCycle(1)}
              aria-label="Next stories"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#10b981] text-white shadow-sm transition hover:bg-[#059669]"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Video Story Cards Grid (1-card running carousel on mobile, 3-col carousel on desktop) */}
        <div
          ref={cardsGridRef}
          className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {visibleStories.map((story, idx) => (
            <article
              key={`${story.id}-${offset}`}
              onClick={() => onPlayStory(story)}
              className={`story-card-item group relative h-[410px] cursor-pointer overflow-hidden rounded-[24px] bg-[#1a221e] shadow-[0_14px_40px_-18px_rgba(16,24,20,0.16)] sm:h-[430px] ${
                idx === 1 ? "hidden md:block" : idx === 2 ? "hidden lg:block" : ""
              }`}
            >
              <video
                src={`${story.videoUrl}#t=0.5`}
                preload="metadata"
                muted
                playsInline
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-black/20" />

              {/* Top Pills */}
              <div className="absolute inset-x-4 top-4 flex items-center justify-between">
                <span className="rounded-full bg-white/90 px-3.5 py-1 text-[11.5px] font-medium text-[#141816] backdrop-blur-md">
                  {story.category}
                </span>
                <span className="rounded-full bg-white/90 px-3 py-1 text-[11.5px] font-medium text-[#141816] backdrop-blur-md">
                  {story.duration}
                </span>
              </div>

              {/* Center Play Button */}
              <div className="absolute inset-x-0 top-[34%] flex justify-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/50 bg-white/30 backdrop-blur-md transition-transform duration-300 group-hover:scale-110">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#10b981] shadow-md">
                    <Play className="ml-0.5 h-5 w-5 fill-[#10b981]" />
                  </span>
                </span>
              </div>

              {/* Bottom Glass Quote Card */}
              <div className="absolute inset-x-3.5 bottom-3.5 rounded-2xl border border-white/60 bg-white/90 p-4 backdrop-blur-md">
                <h3 className="text-[15.5px] font-semibold text-[#141816]">
                  {story.name}
                </h3>
                <p className="text-[11.5px] font-medium text-[#606b66]">
                  {story.subtitle}
                </p>

                <div className="mt-2.5 flex items-start gap-2 text-[12px] leading-snug text-[#27302c]">
                  <span className="mt-0.5 flex shrink-0 items-center gap-1 font-semibold text-[#141816]">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    {story.rating}
                  </span>
                  <span className="text-[#c5ceca]">|</span>
                  <p className="line-clamp-3">{story.quote}</p>
                </div>

                {/* Video Scrubber */}
                <div className="mt-3 flex items-center gap-2.5">
                  <Play className="h-3 w-3 shrink-0 fill-[#141816] text-[#141816]" />
                  <div className="relative h-1 flex-1 rounded-full bg-[#d3dbd7]">
                    <div
                      className="h-full rounded-full bg-[#141816]"
                      style={{ width: `${story.progress}%` }}
                    />
                    <span
                      className="absolute top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full border-2 border-white bg-[#141816] shadow-xs"
                      style={{ left: `calc(${story.progress}% - 5px)` }}
                    />
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Cyclic Carousel Dots */}
        <div className="mt-6 flex items-center justify-center gap-2">
          {VIDEO_STORIES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              aria-label={`Show story ${idx + 1}`}
              onClick={() => {
                setOffset(idx);
                requestAnimationFrame(() => animateCardsTransition(1));
              }}
              className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                offset % VIDEO_STORIES.length === idx
                  ? "w-7 bg-[#10b981]"
                  : "w-2 bg-[#d5ddd9] hover:bg-[#a9b6b0]"
              }`}
            />
          ))}
        </div>

        {/* Bottom Verified Rating Banner */}
        <div className="stories-bottom-banner mt-7 flex flex-col items-start justify-between gap-5 rounded-2xl border border-[#e0efe8] bg-gradient-to-r from-[#f7f9f8] via-[#edf8f3] to-[#e4f5ed] px-6 py-4 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex -space-x-2.5">
              {[
                "/images/dr-adam-nadaf.jpg",
                "/images/patient-meera.jpg",
                "/images/patient-rohan.jpg",
                "/images/doctor-female.jpg",
              ].map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt="Verified patient"
                  className="h-9 w-9 rounded-full border-2 border-white object-cover object-top"
                />
              ))}
            </div>

            <div>
              <div className="flex items-center gap-1.5 text-[15px] font-semibold text-[#141816]">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                <span>4.9</span>
              </div>
              <p className="text-[12px] text-[#5c6662]">
                25 Years of Homoeopathic Practice • Verified patient recovery videos
              </p>
            </div>
          </div>

          <Link
            href="/stories"
            className="group inline-flex items-center gap-3 rounded-full bg-[#10b981] py-2 pl-5 pr-2 text-[13px] font-semibold text-white shadow-sm transition-all duration-300 hover:bg-[#059669]"
          >
            <span>Watch All Recovery Videos</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#10b981] transition-transform duration-300 group-hover:translate-x-0.5">
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
