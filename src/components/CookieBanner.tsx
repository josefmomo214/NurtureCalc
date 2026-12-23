"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/Button";
import Link from "next/link";

export default function CookieBanner() {
  let isVisible = false;
  let setIsVisible = (_val: boolean | ((prev: boolean) => boolean)) => {};

  try {
    const [vis, setVis] = useState(false);
    isVisible = vis;
    setIsVisible = setVis;

    useEffect(() => {
      try {
        const consent = localStorage.getItem("nurturecalc_cookie_consent");
        if (!consent) {
          setVis(true);
        }
      } catch {
        // Storage unavailable
      }
    }, []);
  } catch {
    // Prerender fallback when hooks dispatcher is null
  }

  const handleAccept = () => {
    try {
      localStorage.setItem("nurturecalc_cookie_consent", "accepted");
    } catch {}
    setIsVisible(false);
  };

  const handleDecline = () => {
    try {
      localStorage.setItem("nurturecalc_cookie_consent", "declined");
    } catch {}
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 md:p-6 animate-in slide-in-from-bottom-12 duration-500">
      <div className="max-w-7xl mx-auto bg-white/95 backdrop-blur-md border border-[#E8A0A8]/20 shadow-[0_-10px_40px_rgba(232,160,168,0.15)] rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center gap-6 md:gap-12 text-[#3D2C2C]">
        <div className="flex-1 space-y-2 text-center md:text-left">
          <p className="text-sm md:text-base leading-relaxed">
            We use cookies to personalise content and ads, and to analyse our traffic. By clicking Accept you consent to our use of cookies. Read our <Link href="/privacy-policy" className="underline hover:text-[#E8A0A8] transition-colors">Privacy Policy</Link> to learn more.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={handleDecline}
            className="min-h-[48px] px-6 rounded-full border-2 border-[#E8A0A8] bg-[#F9E4E8] text-[#3D2C2C] font-medium text-sm whitespace-nowrap hover:bg-[#E8A0A8]/30 transition-colors"
          >
            Decline
          </button>
          <Button
            onClick={handleAccept}
            className="bg-[#E8A0A8] hover:bg-[#D58A92] text-white whitespace-nowrap"
          >
            Accept
          </Button>
        </div>
      </div>
    </div>
  );
}
