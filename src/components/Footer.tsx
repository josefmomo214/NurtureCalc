import Link from "next/link";
import CookieSettingsButton from "@/components/CookieSettingsButton";

const BLOG_CATEGORY_LINKS = [
  { label: "Recovery", href: "/blog/recovery/" },
  { label: "Nutrition", href: "/blog/nutrition/" },
  { label: "Fitness", href: "/blog/fitness/" },
  { label: "Baby Health", href: "/blog/baby-health/" },
];

export default function Footer() {
  return (
    <footer className="bg-[#3D2C2C] text-[#FFFDF9] py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 border-b border-[#FFFDF9]/10 pb-12">
          {/* Logo */}
          <Link href="/" className="font-serif text-3xl hover:opacity-80 transition-opacity">
            NurtureCalc
          </Link>

          {/* Links */}
          <nav className="flex flex-wrap justify-center gap-8 md:gap-12 items-center">
            {[
              { label: "Privacy Policy", href: "/privacy-policy" },
              { label: "Terms of Use", href: "/terms-of-use/" },
              { label: "Medical Disclaimer", href: "/medical-disclaimer/" },
              { label: "Affiliate Disclosure", href: "/affiliate-disclosure" },
              { label: "Editorial Standards", href: "/editorial-standards" },
              { label: "About", href: "/about" },
              { label: "Editorial Team", href: "/author/nurturecalc-team" },
              { label: "Contact", href: "/contact" }
            ].map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="font-label text-xs font-bold tracking-widest uppercase hover:text-[#E8A0A8] transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <CookieSettingsButton />
          </nav>
        </div>

        {/* Blog Topics */}
        <nav className="flex flex-wrap justify-center md:justify-start items-center gap-x-6 gap-y-3">
          <span className="font-label text-xs font-bold tracking-widest uppercase opacity-40">Blog:</span>
          <Link href="/blog/" className="font-label text-xs font-bold tracking-widest uppercase hover:text-[#E8A0A8] transition-colors">
            All Articles
          </Link>
          <Link href="/postpartum-week-by-week/" className="font-label text-xs font-bold tracking-widest uppercase hover:text-[#E8A0A8] transition-colors">
            Week by Week
          </Link>
          <Link href="/guides/" className="font-label text-xs font-bold tracking-widest uppercase hover:text-[#E8A0A8] transition-colors">
            Guides
          </Link>
          {BLOG_CATEGORY_LINKS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="font-label text-xs font-bold tracking-widest uppercase hover:text-[#E8A0A8] transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Social Icons */}
        <div className="flex justify-center md:justify-start gap-6 py-4">
          <a href="https://www.facebook.com/profile.php?id=61573471182996" target="_blank" rel="noopener noreferrer" className="text-[#E8A0A8] hover:text-[#D58A92] transition-colors" aria-label="Facebook">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
            </svg>
          </a>
          <a href="https://www.pinterest.com/NurtureCalc/" target="_blank" rel="noopener noreferrer" className="text-[#E8A0A8] hover:text-[#D58A92] transition-colors" aria-label="Pinterest">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z" />
            </svg>
          </a>
          <a href="https://www.linkedin.com/company/nurturecalc/" target="_blank" rel="noopener noreferrer" className="text-[#E8A0A8] hover:text-[#D58A92] transition-colors" aria-label="LinkedIn">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
          </a>
          <a href="https://www.youtube.com/@NurtureCalc" target="_blank" rel="noopener noreferrer" className="text-[#E8A0A8] hover:text-[#D58A92] transition-colors" aria-label="NurtureCalc on YouTube">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
            </svg>
          </a>
        </div>

        <div className="text-center md:text-left">
          <p className="font-label text-xs font-bold tracking-widest opacity-60 uppercase">
            © 2026 NurtureCalc.com — made with care for new mothers
          </p>
          <p className="font-label text-[10px] font-bold tracking-widest opacity-40 uppercase mt-2">
            NurtureCalc provides general health information only. Content is not a substitute for professional medical advice. Always consult a qualified healthcare provider.
          </p>
        </div>
      </div>
    </footer>
  );
}
