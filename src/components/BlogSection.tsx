"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowRight, CornerDownRight } from "lucide-react";
import { BLOG_POSTS, BlogPost } from "@/data/clinicData";

gsap.registerPlugin(ScrollTrigger);

interface BlogSectionProps {
  onSelectPost: (post: BlogPost) => void;
}

export default function BlogSection({ onSelectPost }: BlogSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const visiblePosts = Array.from(
    { length: 3 },
    (_, i) => BLOG_POSTS[(offset + i) % BLOG_POSTS.length]
  );

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".blog-header-animate", {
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

      gsap.from(".blog-card", {
        y: 36,
        opacity: 0,
        duration: 0.75,
        stagger: 0.14,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".blog-grid",
          start: "top 92%",
          end: "bottom 8%",
          toggleActions: "play reset play reset",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const animateSlide = useCallback((dir: number) => {
    if (!gridRef.current) return;
    gsap.fromTo(
      gridRef.current.children,
      { x: dir > 0 ? 28 : -28, opacity: 0.25 },
      {
        x: 0,
        opacity: 1,
        duration: 0.5,
        stagger: 0.06,
        ease: "power2.out",
        clearProps: "opacity,transform",
      }
    );
  }, []);

  const handleCycle = useCallback(
    (dir: number) => {
      setOffset((prev) => (prev + dir + BLOG_POSTS.length) % BLOG_POSTS.length);
      requestAnimationFrame(() => animateSlide(dir));
    },
    [animateSlide]
  );

  // Auto-running cyclic blog carousel
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      handleCycle(1);
    }, 5200);
    return () => clearInterval(timer);
  }, [isPaused, handleCycle]);

  return (
    <section
      id="blog"
      ref={sectionRef}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px]">
        <span className="blog-header-animate inline-flex items-center rounded-full border border-[#e2e8e5] bg-[#f7f9f8] px-4 py-1.5 text-[12px] font-medium text-[#3b4440]">
          Our Insights
        </span>

        <div className="blog-header-animate mt-5 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 className="max-w-3xl text-3xl font-semibold leading-[1.15] tracking-[-0.02em] text-[#141816] sm:text-4xl lg:text-[42px]">
            Gentle Homeopathic Care Ensures Deep
            <br className="hidden sm:block" /> Healing and Long-Lasting Immunity.
          </h2>

          <div className="flex items-center gap-2.5 self-start md:self-auto">
            <button
              type="button"
              onClick={() => handleCycle(-1)}
              aria-label="Previous articles"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#e2e7e4] bg-white text-[#141816] shadow-xs transition hover:border-[#10b981] hover:text-[#10b981]"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => handleCycle(1)}
              aria-label="Next articles"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#10b981] text-white shadow-sm transition hover:bg-[#059669]"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Cyclic Blog Carousel (1-card running carousel on mobile, 3-col on desktop) */}
        <div
          ref={gridRef}
          className="blog-grid mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {visiblePosts.map((post, idx) => (
            <article
              key={`${post.id}-${offset}`}
              onClick={() => onSelectPost(post)}
              className={`blog-card group cursor-pointer flex-col overflow-hidden rounded-[22px] border border-[#e6ebe8] bg-white p-3.5 shadow-[0_10px_30px_-20px_rgba(16,24,20,0.12)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-18px_rgba(16,24,20,0.16)] ${
                idx === 0
                  ? "flex"
                  : idx === 1
                    ? "hidden md:flex"
                    : "hidden lg:flex"
              }`}
            >
              <div className="relative overflow-hidden rounded-2xl bg-[#eef2f0]">
                <img
                  src={post.image}
                  alt={post.title}
                  className="h-52 w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-medium text-[#141816] backdrop-blur-md">
                  {post.category}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between px-1.5 pb-2 pt-4">
                <div>
                  <div className="flex items-center justify-between gap-2 text-[11.5px] text-[#6d7772]">
                    <div className="flex items-center gap-2">
                      <img
                        src={post.authorAvatar}
                        alt={post.author}
                        className="h-7 w-7 rounded-full object-cover"
                      />
                      <div>
                        <p className="font-semibold text-[#141816]">
                          {post.author}
                        </p>
                        <p className="text-[10.5px] text-[#838d88]">
                          {post.readTime}
                        </p>
                      </div>
                    </div>
                    <span>• {post.date}</span>
                  </div>

                  <h3 className="mt-4 text-[17px] font-semibold leading-snug text-[#141816] transition-colors group-hover:text-[#0c7a55]">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-[#636e69]">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-5 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#10b981]">
                  <CornerDownRight className="h-3.5 w-3.5" />
                  <span>Learn More</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Carousel Dots */}
        <div className="mt-6 flex items-center justify-center gap-2">
          {BLOG_POSTS.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              aria-label={`Show article ${idx + 1}`}
              onClick={() => {
                setOffset(idx);
                requestAnimationFrame(() => animateSlide(1));
              }}
              className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                offset % BLOG_POSTS.length === idx
                  ? "w-7 bg-[#10b981]"
                  : "w-2 bg-[#d5ddd9] hover:bg-[#a9b6b0]"
              }`}
            />
          ))}
        </div>

        {/* Centered CTA */}
        <div className="mt-8 flex justify-center">
          <Link
            href="/blog"
            className="group inline-flex items-center gap-3 rounded-full bg-[#10b981] py-2 pl-5 pr-2 text-[13.5px] font-semibold text-white shadow-md transition-all duration-300 hover:bg-[#059669]"
          >
            <span>Read More Blog</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#10b981] transition-transform duration-300 group-hover:translate-x-0.5">
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
