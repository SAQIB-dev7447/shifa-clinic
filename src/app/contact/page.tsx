"use client";

import React, { useState } from "react";
import { CheckCircle2, Clock, Mail, MapPin, Phone } from "lucide-react";
import SiteNavbar from "@/components/SiteNavbar";
import FooterSection from "@/components/FooterSection";
import { BookingModal } from "@/components/ClinicModals";

export default function ContactPage() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [visitType, setVisitType] = useState<"online" | "clinic">("online");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <div className="min-h-screen bg-white text-[#141816]">
      <SiteNavbar onBookClick={() => setBookingOpen(true)} />

      <section className="bg-[#f6f8f7] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Clinic Details */}
          <div className="lg:col-span-5">
            <span className="inline-flex rounded-full bg-[#e5f6ee] px-4 py-1.5 text-[12px] font-medium text-[#0c7a55]">
              Contact &amp; Appointments
            </span>
            <h1 className="mt-4 text-3xl font-semibold leading-[1.14] tracking-[-0.02em] text-[#141816] sm:text-5xl">
              Begin Your Natural{" "}
              <span className="text-[#8c9691]">Healing Journey</span>
            </h1>
            <p className="mt-4 text-[15px] leading-relaxed text-[#5c6662]">
              Book an in-clinic visit or a 45-minute online constitutional
              consultation from anywhere in the world.
            </p>

            <div className="mt-8 space-y-4">
              {[
                {
                  icon: Mail,
                  label: "Email",
                  value: "adam.nadaf@gmail.com",
                },
                {
                  icon: Phone,
                  label: "Mobile / WhatsApp",
                  value: "9860807780",
                },
                {
                  icon: MapPin,
                  label: "Clinic Address",
                  value: "Near Chand-Tara Masjid, Shahunagar, Jaysingpur",
                },
                {
                  icon: Clock,
                  label: "Instagram",
                  value: "@adam.nadaf.33",
                },
              ].map((info) => {
                const Icon = info.icon;
                return (
                  <div
                    key={info.label}
                    className="flex items-start gap-3.5 rounded-2xl border border-[#e3e8e5] bg-white p-4"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#eefaf4] text-[#10b981]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-[11.5px] font-medium text-[#6b7570]">
                        {info.label}
                      </p>
                      <p className="text-[14px] font-semibold text-[#141816]">
                        {info.value}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7">
            <div className="rounded-[26px] border border-[#e3e8e5] bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-2xl font-semibold text-[#141816]">
                Request a Consultation
              </h2>
              <p className="mt-1.5 text-[13.5px] text-[#5c6662]">
                Our care coordinator will confirm your slot within 2 hours.
              </p>

              {submitted ? (
                <div className="my-12 flex flex-col items-center text-center">
                  <CheckCircle2 className="h-12 w-12 text-[#10b981]" />
                  <h3 className="mt-3 text-xl font-semibold text-[#141816]">
                    Request Received
                  </h3>
                  <p className="mt-1.5 max-w-sm text-[13.5px] text-[#5c6662]">
                    Thank you! Our homeopathic care desk has received your
                    details and will email your appointment confirmation.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="grid grid-cols-2 gap-2 rounded-full bg-[#f3f6f5] p-1">
                    <button
                      type="button"
                      onClick={() => setVisitType("online")}
                      className={`cursor-pointer rounded-full py-2 text-[13px] font-medium transition ${
                        visitType === "online"
                          ? "bg-white text-[#141816] shadow-xs"
                          : "text-[#636e69]"
                      }`}
                    >
                      Online Consultation
                    </button>
                    <button
                      type="button"
                      onClick={() => setVisitType("clinic")}
                      className={`cursor-pointer rounded-full py-2 text-[13px] font-medium transition ${
                        visitType === "clinic"
                          ? "bg-white text-[#141816] shadow-xs"
                          : "text-[#636e69]"
                      }`}
                    >
                      In-Clinic Visit
                    </button>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <input
                      type="text"
                      required
                      placeholder="Full Name"
                      className="rounded-xl border border-[#dfe5e2] px-4 py-3 text-[13.5px] outline-none focus:border-[#10b981]"
                    />
                    <input
                      type="email"
                      required
                      placeholder="Email Address"
                      className="rounded-xl border border-[#dfe5e2] px-4 py-3 text-[13.5px] outline-none focus:border-[#10b981]"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <input
                      type="tel"
                      required
                      placeholder="Phone Number"
                      className="rounded-xl border border-[#dfe5e2] px-4 py-3 text-[13.5px] outline-none focus:border-[#10b981]"
                    />
                    <select className="rounded-xl border border-[#dfe5e2] px-4 py-3 text-[13.5px] text-[#141816] outline-none focus:border-[#10b981]">
                      <option>Liver Cirrhosis</option>
                      <option>Kidney Failure</option>
                      <option>Acute Renal Failure (ARF)</option>
                      <option>Cancer Support</option>
                      <option>Individualized Homoeopathic Treatment</option>
                      <option>Treatment for Various Diseases</option>
                    </select>
                  </div>

                  <textarea
                    rows={4}
                    placeholder="Briefly describe your symptoms or health goals..."
                    className="w-full rounded-xl border border-[#dfe5e2] px-4 py-3 text-[13.5px] outline-none focus:border-[#10b981]"
                  />

                  <button
                    type="submit"
                    className="w-full cursor-pointer rounded-full bg-[#10b981] py-3.5 text-[14px] font-semibold text-white shadow-sm transition hover:bg-[#059669]"
                  >
                    Submit Consultation Request
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <FooterSection />
      <BookingModal open={bookingOpen} onClose={() => setBookingOpen(false)} />
    </div>
  );
}
