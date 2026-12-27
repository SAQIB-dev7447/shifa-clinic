"use client";

import React, { useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HeroSection from "@/components/HeroSection";
import ProcessBar from "@/components/ProcessBar";
import StatsClinicSection from "@/components/StatsClinicSection";
import AboutSection from "@/components/AboutSection";
import PatientStoriesSection from "@/components/PatientStoriesSection";
import TestimonialSection from "@/components/TestimonialSection";
import WhyChooseSection from "@/components/WhyChooseSection";
import BlogSection from "@/components/BlogSection";
import FooterSection from "@/components/FooterSection";
import {
  BlogModal,
  BookingModal,
  StoryModal,
} from "@/components/ClinicModals";
import { BlogPost, VideoStory } from "@/data/clinicData";

export default function HomePage() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedStory, setSelectedStory] = useState<VideoStory | null>(null);
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const refresh = () => ScrollTrigger.refresh();
    const t1 = setTimeout(refresh, 150);
    const t2 = setTimeout(refresh, 600);
    window.addEventListener("load", refresh);

    const observer = new ResizeObserver(() => {
      ScrollTrigger.refresh();
    });
    observer.observe(document.body);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      window.removeEventListener("load", refresh);
      observer.disconnect();
    };
  }, []);

  return (
    <main className="min-h-screen bg-white text-[#141816]">
      <HeroSection onBookClick={() => setBookingOpen(true)} />

      {/* Overlapping Sheet Container that glides smoothly over the sticky Hero */}
      <div className="relative z-10 overflow-x-hidden rounded-t-[26px] bg-white shadow-[0_-24px_60px_-15px_rgba(16,24,20,0.22)] sm:rounded-t-[36px]">
        <ProcessBar />
        <StatsClinicSection />
        <AboutSection onBookClick={() => setBookingOpen(true)} />
        <PatientStoriesSection onPlayStory={(story) => setSelectedStory(story)} />
        <TestimonialSection />
        <WhyChooseSection />
        <BlogSection onSelectPost={(post) => setSelectedPost(post)} />
        <FooterSection />
      </div>

      <BookingModal
        open={bookingOpen}
        onClose={() => setBookingOpen(false)}
      />
      <StoryModal
        story={selectedStory}
        onClose={() => setSelectedStory(null)}
      />
      <BlogModal
        post={selectedPost}
        onClose={() => setSelectedPost(null)}
      />
    </main>
  );
}
