"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Check, Mail } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function FooterSection() {
  const footerRef = useRef<HTMLElement>(null);
  const watermarkRef = useRef<HTMLDivElement>(null);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".footer-stagger", {
        y: 24,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 94%",
          end: "bottom 5%",
          toggleActions: "play reset play reset",
        },
      });

      if (watermarkRef.current) {
        gsap.from(watermarkRef.current, {
          y: 40,
          opacity: 0,
          duration: 1.0,
          ease: "power3.out",
          scrollTrigger: {
            trigger: watermarkRef.current,
            start: "top 98%",
            end: "bottom 2%",
            toggleActions: "play reset play reset",
          },
        });
      }
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 3500);
  };

  return (
    <footer
      id="contact"
      ref={footerRef}
      className="bg-[#f3f6f5] px-4 pb-8 pt-16 sm:px-6 lg:px-8 lg:pt-20"
    >
      <div className="mx-auto max-w-[1360px]">
        {/* Top Row: Headline + Newsletter */}
        <div className="footer-stagger flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
          <div>
            <h2 className="text-3xl font-semibold leading-[1.15] tracking-[-0.02em] text-[#141816] sm:text-4xl">
              Your Wellness Matters
              <span className="block text-[#8c9691]">
                Connect With Us Today
              </span>
            </h2>
          </div>

          <form
            onSubmit={handleSubscribe}
            className="flex w-full max-w-md items-center rounded-full border border-[#e0e6e3] bg-white p-1.5 shadow-xs"
          >
            <div className="flex flex-1 items-center gap-2.5 pl-4">
              <Mail className="h-4 w-4 text-[#8c9691]" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your Email Address"
                className="w-full bg-transparent text-[13.5px] text-[#141816] placeholder-[#8c9691] outline-none"
              />
            </div>
            <button
              type="submit"
              className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-[#10b981] px-4 py-2.5 text-[12.5px] font-semibold text-white transition hover:bg-[#059669] sm:px-6 sm:text-[13px]"
            >
              {subscribed ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  <span>Subscribed</span>
                </>
              ) : (
                <span>Subscribe</span>
              )}
            </button>
          </form>
        </div>

        {/* Middle 4-Column Directory */}
        <div className="footer-stagger mt-14 grid grid-cols-2 gap-8 sm:grid-cols-4">
          <div>
            <p className="text-[11px] font-semibold tracking-wider text-[#7f8984]">
              CLINIC
            </p>
            <ul className="mt-4 space-y-2.5 text-[13.5px] font-medium text-[#2c3531]">
              <li>
                <Link href="/" className="transition hover:text-[#10b981]">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/treatments"
                  className="transition hover:text-[#10b981]"
                >
                  Treatments
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition hover:text-[#10b981]">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/stories" className="transition hover:text-[#10b981]">
                  Stories
                </Link>
              </li>
              <li>
                <Link href="/blog" className="transition hover:text-[#10b981]">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-[#10b981]">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-[11px] font-semibold tracking-wider text-[#7f8984]">
              SPECIALITIES
            </p>
            <ul className="mt-4 space-y-2.5 text-[13.5px] font-medium text-[#2c3531]">
              <li>
                <Link
                  href="/treatments"
                  className="transition hover:text-[#10b981]"
                >
                  Liver Cirrhosis
                </Link>
              </li>
              <li>
                <Link
                  href="/treatments"
                  className="transition hover:text-[#10b981]"
                >
                  Kidney Failure
                </Link>
              </li>
              <li>
                <Link
                  href="/treatments"
                  className="transition hover:text-[#10b981]"
                >
                  Acute Renal Failure (ARF)
                </Link>
              </li>
              <li>
                <Link href="/stories" className="transition hover:text-[#10b981]">
                  Patient Recovery Stories
                </Link>
              </li>
              <li>
                <Link
                  href="/treatments"
                  className="transition hover:text-[#10b981]"
                >
                  Individualized Treatment
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-[11px] font-semibold tracking-wider text-[#7f8984]">
              CLINIC DETAILS
            </p>
            <ul className="mt-4 space-y-2.5 text-[13.5px] font-medium text-[#2c3531]">
              <li>
                <span className="text-[#141816]">Dr. Adam Farid Nadaf</span>
              </li>
              <li>
                <span className="text-[#5c6662]">25 Years Practice</span>
              </li>
              <li>
                <Link href="/about" className="transition hover:text-[#10b981]">
                  Shahunagar, Jaysingpur
                </Link>
              </li>
              <li>
                <a
                  href="tel:9860807780"
                  className="transition hover:text-[#10b981]"
                >
                  +91 9860807780
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-[11px] font-semibold tracking-wider text-[#7f8984]">
              CONTACT
            </p>
            <p className="mt-4 text-[10.5px] font-medium tracking-wide text-[#7f8984]">
              APPOINTMENTS &amp; CONSULTATION
            </p>
            <a
              href="mailto:adam.nadaf@gmail.com"
              className="mt-1.5 inline-block border-b border-[#141816] pb-0.5 text-[14.5px] font-semibold text-[#141816] transition hover:border-[#10b981] hover:text-[#10b981]"
            >
              adam.nadaf@gmail.com
            </a>
            <p className="mt-2 text-[13px] font-semibold text-[#0c7a55]">
              WhatsApp / Call: 9860807780
            </p>

            <p className="mt-5 text-[11.5px] font-medium text-[#5c6662]">
              Instagram
            </p>
            <div className="mt-2 flex items-center gap-2.5">
              <a
                href="https://instagram.com/adam.nadaf.33"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#dce2df] bg-white px-3.5 py-1.5 text-[12px] font-semibold text-[#141816] transition hover:border-[#10b981] hover:text-[#10b981]"
              >
                <span>@adam.nadaf.33</span>
              </a>
            </div>
          </div>
        </div>

        {/* Giant Watermark */}
        <div
          ref={watermarkRef}
          className="mt-10 select-none overflow-hidden text-center sm:mt-12"
        >
          <span className="block bg-gradient-to-b from-[#d8dedb] to-[#edf1ef] bg-clip-text text-[8.5vw] font-bold leading-[0.95] tracking-[-0.04em] text-transparent sm:text-[96px] lg:text-[132px]">
            Shifa Homoeopathic
          </span>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-[#e2e7e4] pt-5 text-[11.5px] text-[#6b7570] sm:flex-row">
          <p>© 2026 Shifa Homoeopathic Clinic • Dr. Adam Farid Nadaf</p>
          <div className="flex items-center gap-3">
            <a href="tel:9860807780" className="hover:text-[#141816]">
              Call: 9860807780
            </a>
            <span>•</span>
            <a
              href="mailto:adam.nadaf@gmail.com"
              className="hover:text-[#141816]"
            >
              adam.nadaf@gmail.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
