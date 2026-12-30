"use client";

export default function CookieSettingsButton() {
  return (
    <button
      onClick={() => {
        try {
          const gfc = (window as any).googlefc;
          if (gfc && typeof gfc.showRevocationMessage === "function") {
            gfc.showRevocationMessage();
          } else if (gfc && gfc.callbackQueue) {
            gfc.callbackQueue.push(() => {
              if ((window as any).googlefc && typeof (window as any).googlefc.showRevocationMessage === "function") {
                (window as any).googlefc.showRevocationMessage();
              }
            });
          }
        } catch {}
      }}
      className="font-label text-xs font-bold tracking-widest uppercase hover:text-[#E8A0A8] transition-colors bg-transparent border-none cursor-pointer text-[#FFFDF9] p-0"
    >
      Cookie Settings
    </button>
  );
}
