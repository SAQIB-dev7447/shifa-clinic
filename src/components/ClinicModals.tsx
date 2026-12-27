"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Calendar, CheckCircle2, Clock, Star, X } from "lucide-react";
import { BlogPost, VideoStory } from "@/data/clinicData";

interface BookingModalProps {
  open: boolean;
  onClose: () => void;
}

export function BookingModal({ open, onClose }: BookingModalProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [submitted, setSubmitted] = useState(false);
  const [mode, setMode] = useState<"online" | "clinic">("online");

  useEffect(() => {
    if (open && cardRef.current) {
      gsap.fromTo(
        cardRef.current,
        { scale: 0.92, y: 24, opacity: 0 },
        { scale: 1, y: 0, opacity: 1, duration: 0.35, ease: "power3.out" }
      );
    }
  }, [open]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        ref={cardRef}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg rounded-[26px] border border-[#e3e8e5] bg-white p-6 shadow-2xl sm:p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="inline-flex rounded-full bg-[#e5f6ee] px-3 py-1 text-[11px] font-semibold text-[#0c7a55]">
              Dr. Adam Farid Nadaf • 25 Years Experience
            </span>
            <h3 className="mt-2.5 text-2xl font-semibold text-[#141816]">
              Book Your Consultation
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#e3e8e5] text-[#5c6662] transition hover:bg-[#f4f6f5]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {submitted ? (
          <div className="my-10 flex flex-col items-center text-center">
            <CheckCircle2 className="h-12 w-12 text-[#10b981]" />
            <h4 className="mt-3 text-xl font-semibold text-[#141816]">
              Appointment Confirmed
            </h4>
            <p className="mt-1.5 text-[13.5px] text-[#5c6662]">
              Dr. Adam Farid Nadaf&apos;s clinic desk will reach out shortly, or
              call/WhatsApp 9860807780 directly.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div className="grid grid-cols-2 gap-2 rounded-full bg-[#f3f6f5] p-1">
              <button
                type="button"
                onClick={() => setMode("online")}
                className={`cursor-pointer rounded-full py-2 text-[13px] font-medium transition ${
                  mode === "online"
                    ? "bg-white text-[#141816] shadow-xs"
                    : "text-[#636e69]"
                }`}
              >
                Online Video Call
              </button>
              <button
                type="button"
                onClick={() => setMode("clinic")}
                className={`cursor-pointer rounded-full py-2 text-[13px] font-medium transition ${
                  mode === "clinic"
                    ? "bg-white text-[#141816] shadow-xs"
                    : "text-[#636e69]"
                }`}
              >
                In-Clinic Visit
              </button>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <input
                type="text"
                required
                placeholder="Full Name"
                className="rounded-xl border border-[#dfe5e2] px-4 py-2.5 text-[13.5px] outline-none focus:border-[#10b981]"
              />
              <input
                type="email"
                required
                placeholder="Email Address"
                className="rounded-xl border border-[#dfe5e2] px-4 py-2.5 text-[13.5px] outline-none focus:border-[#10b981]"
              />
            </div>

            <select className="w-full rounded-xl border border-[#dfe5e2] px-4 py-2.5 text-[13.5px] text-[#141816] outline-none focus:border-[#10b981]">
              <option>Liver Cirrhosis</option>
              <option>Kidney Failure</option>
              <option>Acute Renal Failure (ARF)</option>
              <option>Cancer Support</option>
              <option>Individualized Homoeopathic Treatment</option>
              <option>Treatment for Various Diseases</option>
            </select>

            <div className="flex items-center gap-4 text-[12px] text-[#5c6662]">
              <span className="flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-[#10b981]" />
                Call / WhatsApp: 9860807780
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-[#10b981]" />
                Jaysingpur &amp; Online
              </span>
            </div>

            <button
              type="submit"
              className="w-full cursor-pointer rounded-full bg-[#10b981] py-3 text-[14px] font-semibold text-white shadow-md transition hover:bg-[#059669]"
            >
              Confirm Consultation
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export function StoryModal({
  story,
  onClose,
}: {
  story: VideoStory | null;
  onClose: () => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (story && cardRef.current) {
      gsap.fromTo(
        cardRef.current,
        { scale: 0.94, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.35, ease: "power3.out" }
      );
    }
  }, [story]);

  if (!story) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        ref={cardRef}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl overflow-hidden rounded-[26px] bg-white shadow-2xl"
      >
        <div className="relative h-80 w-full bg-black sm:h-96">
          <video
            src={story.videoUrl}
            controls
            autoPlay
            playsInline
            className="h-full w-full object-contain"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close video story"
            className="absolute right-4 top-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#141816] shadow-md"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-semibold text-[#141816]">
                {story.name}
              </h3>
              <p className="text-[13px] text-[#5c6662]">{story.subtitle}</p>
            </div>
            <span className="flex items-center gap-1 rounded-full bg-[#eefaf4] px-3 py-1 text-[13px] font-semibold text-[#0c7a55]">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              {story.rating}
            </span>
          </div>

          <p className="mt-4 text-[15px] leading-relaxed text-[#27302c]">
            {story.quote}
          </p>
        </div>
      </div>
    </div>
  );
}

export function BlogModal({
  post,
  onClose,
}: {
  post: BlogPost | null;
  onClose: () => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (post && cardRef.current) {
      gsap.fromTo(
        cardRef.current,
        { scale: 0.94, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.35, ease: "power3.out" }
      );
    }
  }, [post]);

  if (!post) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        ref={cardRef}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl overflow-hidden rounded-[26px] bg-white shadow-2xl"
      >
        <div className="relative h-60 w-full">
          <img
            src={post.image}
            alt={post.title}
            className="h-full w-full object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close article"
            className="absolute right-4 top-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#141816] shadow-md"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <span className="inline-flex rounded-full bg-[#eefaf4] px-3 py-1 text-[11.5px] font-medium text-[#0c7a55]">
            {post.category} • {post.readTime}
          </span>
          <h3 className="mt-3 text-2xl font-semibold text-[#141816]">
            {post.title}
          </h3>
          <p className="mt-2 text-[13px] text-[#6b7570]">
            By {post.author} • {post.date}
          </p>
          <p className="mt-4 text-[14.5px] leading-relaxed text-[#3a4440]">
            {post.excerpt} Classical constitutional homeopathy looks beyond
            isolated surface symptoms to understand sleep patterns, emotional
            triggers, thermal sensitivity, and hereditary predispositions. With
            gentle micro-doses and structured 4-week follow-ups, the body
            gradually restores self-regulation without dependency or side
            effects.
          </p>
        </div>
      </div>
    </div>
  );
}
