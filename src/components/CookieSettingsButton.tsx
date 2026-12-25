"use client";

export default function CookieSettingsButton() {
  return (
    <button
      onClick={() => {
        try {
          localStorage.removeItem("nurturecalc_cookie_consent");
          window.dispatchEvent(new Event("nurturecalc_cookie_reset"));
        } catch {}
      }}
      className="font-label text-xs font-bold tracking-widest uppercase hover:text-[#E8A0A8] transition-colors bg-transparent border-none cursor-pointer text-[#FFFDF9] p-0"
    >
      Cookie Settings
    </button>
  );
}
