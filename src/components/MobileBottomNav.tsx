"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  Home,
  Info,
  Phone,
  PlayCircle,
  Stethoscope,
} from "lucide-react";

const MOBILE_NAV_ITEMS = [
  { label: "Home", href: "/", icon: Home },
  { label: "Treatments", href: "/treatments", icon: Stethoscope },
  { label: "About", href: "/about", icon: Info },
  { label: "Stories", href: "/stories", icon: PlayCircle },
  { label: "Blog", href: "/blog", icon: BookOpen },
  { label: "Contact", href: "/contact", icon: Phone },
];

export default function MobileBottomNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Mobile Floating Navigation"
      className="fixed inset-x-3 bottom-3 z-40 md:hidden"
    >
      <div className="mx-auto flex max-w-md items-center justify-between gap-0.5 rounded-full border border-[#dce3df]/90 bg-white/92 p-1.5 shadow-[0_14px_38px_-10px_rgba(16,24,20,0.24)] backdrop-blur-lg">
        {MOBILE_NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-1 flex-col items-center justify-center gap-0.5 rounded-full py-1.5 text-[10px] font-medium transition-all duration-300 ${
                isActive
                  ? "bg-[#10b981] text-white shadow-xs"
                  : "text-[#4a5450] hover:bg-[#f2f6f4] hover:text-[#141816]"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span className="leading-none">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
