"use client";

import React, { useState } from "react";
import { CornerDownRight } from "lucide-react";
import SiteNavbar from "@/components/SiteNavbar";
import FooterSection from "@/components/FooterSection";
import { BlogModal, BookingModal } from "@/components/ClinicModals";
import { BLOG_POSTS, BlogPost } from "@/data/clinicData";

export default function BlogPage() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [category, setCategory] = useState("All");

  const categories = ["All", ...Array.from(new Set(BLOG_POSTS.map((p) => p.category)))];
  const posts =
    category === "All"
      ? BLOG_POSTS
      : BLOG_POSTS.filter((p) => p.category === category);

  return (
    <div className="min-h-screen bg-white text-[#141816]">
      <SiteNavbar onBookClick={() => setBookingOpen(true)} />

      <section className="bg-[#f6f8f7] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-[1360px]">
          <span className="inline-flex rounded-full bg-[#e5f6ee] px-4 py-1.5 text-[12px] font-medium text-[#0c7a55]">
            Our Insights Journal
          </span>
          <h1 className="mt-4 max-w-3xl text-3xl font-semibold leading-[1.14] tracking-[-0.02em] text-[#141816] sm:text-5xl">
            Homeopathy Research &amp;{" "}
            <span className="text-[#8c9691]">Holistic Living Guides</span>
          </h1>

          <div className="mt-8 flex flex-wrap gap-2.5">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`cursor-pointer rounded-full px-4 py-2 text-[12.5px] font-medium transition ${
                  category === cat
                    ? "bg-[#10b981] text-white shadow-sm"
                    : "border border-[#e3e8e5] bg-white text-[#343d39] hover:border-[#10b981]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="px-3 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="mx-auto grid max-w-[1360px] grid-cols-2 gap-3.5 sm:gap-6 lg:grid-cols-3">
          {posts.map((post) => (
            <article
              key={post.id}
              onClick={() => setSelectedPost(post)}
              className="group flex cursor-pointer flex-col overflow-hidden rounded-[18px] border border-[#e6ebe8] bg-white p-2.5 shadow-xs transition hover:-translate-y-1 sm:rounded-[22px] sm:p-3.5"
            >
              <div className="relative overflow-hidden rounded-xl bg-[#eef2f0] sm:rounded-2xl">
                <img
                  src={post.image}
                  alt={post.title}
                  className="h-32 w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-52"
                />
                <span className="absolute left-2 top-2 rounded-full bg-white/90 px-2 py-0.5 text-[9.5px] font-medium text-[#141816] sm:left-3 sm:top-3 sm:px-3 sm:py-1 sm:text-[11px]">
                  {post.category}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between px-1 pb-1 pt-3 sm:px-1.5 sm:pb-2 sm:pt-4">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-1 text-[10px] text-[#6d7772] sm:gap-2 sm:text-[11.5px]">
                    <div className="flex items-center gap-1.5 sm:gap-2">
                      <img
                        src={post.authorAvatar}
                        alt={post.author}
                        className="h-5 w-5 rounded-full object-cover sm:h-7 sm:w-7"
                      />
                      <div>
                        <p className="font-semibold text-[#141816]">
                          {post.author}
                        </p>
                        <p className="hidden text-[10.5px] text-[#838d88] sm:block">
                          {post.readTime}
                        </p>
                      </div>
                    </div>
                    <span className="hidden sm:inline">• {post.date}</span>
                  </div>

                  <h2 className="mt-2.5 text-[13.5px] font-semibold leading-snug text-[#141816] group-hover:text-[#0c7a55] sm:mt-4 sm:text-[17px]">
                    {post.title}
                  </h2>
                  <p className="mt-1.5 line-clamp-2 text-[11px] leading-relaxed text-[#636e69] sm:line-clamp-none sm:mt-2 sm:text-[13px]">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold text-[#10b981] sm:mt-5 sm:gap-1.5 sm:text-[12.5px]">
                  <CornerDownRight className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                  <span>Read More</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <FooterSection />
      <BookingModal open={bookingOpen} onClose={() => setBookingOpen(false)} />
      <BlogModal post={selectedPost} onClose={() => setSelectedPost(null)} />
    </div>
  );
}
