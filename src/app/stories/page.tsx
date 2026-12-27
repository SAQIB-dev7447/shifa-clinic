"use client";

import React, { useState } from "react";
import { Play, Star } from "lucide-react";
import SiteNavbar from "@/components/SiteNavbar";
import FooterSection from "@/components/FooterSection";
import TestimonialSection from "@/components/TestimonialSection";
import { BookingModal, StoryModal } from "@/components/ClinicModals";
import { VIDEO_STORIES, VideoStory } from "@/data/clinicData";

export default function StoriesPage() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedStory, setSelectedStory] = useState<VideoStory | null>(null);

  return (
    <div className="min-h-screen bg-white text-[#141816]">
      <SiteNavbar onBookClick={() => setBookingOpen(true)} />

      <section className="bg-[#f6f8f7] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-[1360px]">
          <span className="inline-flex rounded-full bg-[#e5f6ee] px-4 py-1.5 text-[12px] font-medium text-[#0c7a55]">
            Patient Recovery Videos
          </span>
          <h1 className="mt-4 max-w-3xl text-3xl font-semibold leading-[1.14] tracking-[-0.02em] text-[#141816] sm:text-5xl">
            Real Healing Journeys{" "}
            <span className="text-[#8c9691]">With Dr. Adam Farid Nadaf</span>
          </h1>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#5c6662]">
            Watch documented patient recovery stories across Acute Renal Failure
            (ARF), Liver Cirrhosis, Kidney Failure, and Cancer care.
          </p>
        </div>
      </section>

      <section className="px-3 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="mx-auto grid max-w-[1360px] grid-cols-2 gap-3.5 sm:gap-6 lg:grid-cols-3">
          {VIDEO_STORIES.map((story) => (
            <article
              key={story.id}
              onClick={() => setSelectedStory(story)}
              className="group relative h-[270px] cursor-pointer overflow-hidden rounded-[18px] bg-[#1a221e] shadow-sm sm:h-[430px] sm:rounded-[24px]"
            >
              <video
                src={`${story.videoUrl}#t=0.5`}
                preload="metadata"
                muted
                playsInline
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-black/20" />

              <div className="absolute inset-x-2.5 top-2.5 flex items-center justify-between gap-1 sm:inset-x-4 sm:top-4">
                <span className="truncate rounded-full bg-white/90 px-2 py-0.5 text-[9.5px] font-medium text-[#141816] sm:px-3.5 sm:py-1 sm:text-[11.5px]">
                  {story.category}
                </span>
                <span className="shrink-0 rounded-full bg-white/90 px-2 py-0.5 text-[9.5px] font-medium text-[#141816] sm:px-3 sm:py-1 sm:text-[11.5px]">
                  {story.duration}
                </span>
              </div>

              <div className="absolute inset-x-0 top-[28%] flex justify-center sm:top-[34%]">
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/50 bg-white/30 backdrop-blur-md transition-transform group-hover:scale-110 sm:h-16 sm:w-16">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#10b981] shadow-md sm:h-11 sm:w-11">
                    <Play className="ml-0.5 h-3.5 w-3.5 fill-[#10b981] sm:h-5 sm:w-5" />
                  </span>
                </span>
              </div>

              <div className="absolute inset-x-2 bottom-2 rounded-xl border border-white/60 bg-white/90 p-2.5 backdrop-blur-md sm:inset-x-3.5 sm:bottom-3.5 sm:rounded-2xl sm:p-4">
                <h2 className="truncate text-[12.5px] font-semibold text-[#141816] sm:text-[15.5px]">
                  {story.name}
                </h2>
                <p className="truncate text-[10px] font-medium text-[#606b66] sm:text-[11.5px]">
                  {story.subtitle}
                </p>
                <div className="mt-1.5 flex items-start gap-1.5 text-[10.5px] text-[#27302c] sm:mt-2.5 sm:gap-2 sm:text-[12px]">
                  <span className="mt-0.5 flex shrink-0 items-center gap-0.5 font-semibold text-[#141816] sm:gap-1">
                    <Star className="h-3 w-3 fill-amber-400 text-amber-400 sm:h-3.5 sm:w-3.5" />
                    {story.rating}
                  </span>
                  <span className="text-[#c5ceca]">|</span>
                  <p className="line-clamp-2 sm:line-clamp-3">{story.quote}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <TestimonialSection />
      <FooterSection />

      <BookingModal open={bookingOpen} onClose={() => setBookingOpen(false)} />
      <StoryModal
        story={selectedStory}
        onClose={() => setSelectedStory(null)}
      />
    </div>
  );
}
