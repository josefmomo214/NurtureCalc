import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Terms of Use | NurtureCalc",
  description: "The terms for using NurtureCalc's free postpartum calculators, guides and articles, including limits on medical advice, acceptable use and intellectual property.",
  alternates: {
    canonical: "/terms-of-use",
  },
  openGraph: {
    title: "Terms of Use | NurtureCalc",
    description: "The terms for using NurtureCalc's free postpartum calculators, guides and articles, including limits on medical advice, acceptable use and intellectual property.",
    url: 'https://nurturecalc.com/terms-of-use',
    type: 'website',
  },
};

export default function TermsOfUsePage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#FFFDF9]">
      <Header />
      
      <main className="flex-1 max-w-4xl mx-auto w-full py-16 px-6">
        <article className="prose prose-rose lg:prose-xl max-w-none text-[#3D2C2C]/80 font-sans leading-relaxed">
          <header className="mb-12 border-b border-[#E8A0A8]/20 pb-8 text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-serif text-[#3D2C2C] leading-tight">
              Terms of Use
            </h1>
            <p className="text-sm font-label uppercase tracking-widest text-[#E8A0A8] font-bold">
              Last updated: 23 December 2026
            </p>
          </header>

          <section className="bg-white p-8 md:p-12 rounded-[2rem] border border-[#E8A0A8]/10 shadow-sm text-lg leading-relaxed space-y-8">
            <div className="space-y-4">
              <p>
                These terms govern your use of NurtureCalc.com, including its calculators, guides, articles and downloadable PDFs. By using the site you agree to these terms. If you do not agree, please do not use the site. NurtureCalc is published by the NurtureCalc Editorial Team; you can contact us at hello@nurturecalc.com.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-serif text-[#3D2C2C] pt-4">What NurtureCalc Is</h2>
              <p>
                NurtureCalc provides free general educational information about postpartum recovery, breastfeeding, pelvic floor recovery, return to exercise and baby growth, plus simple calculators that run in your browser. The site is free to read and use; no account is required.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-serif text-[#3D2C2C] pt-4">Not Medical Advice</h2>
              <p>
                NurtureCalc is not a medical service and does not provide medical advice, diagnosis or treatment. Our content is researched from published guidance, is not reviewed by a clinician, and cannot take your personal circumstances into account. Calculator results are estimates for general information only. Always discuss decisions about your health or your baby&apos;s health with your midwife, health visitor, doctor or other qualified professional, and seek urgent care for concerning symptoms rather than relying on this site. See our <Link href="/medical-disclaimer/" className="text-[#E8A0A8] underline hover:text-[#D58A92]">Medical Disclaimer</Link> for more detail.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-serif text-[#3D2C2C] pt-4">Using the Calculators</h2>
              <p>
                Calculator inputs are processed in your browser to produce your result. Do not enter information you are not comfortable entering, and check results against the method and limits described on each calculator page. A result that looks wrong for you or your baby should be discussed with a professional, not acted on alone.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-serif text-[#3D2C2C] pt-4">Acceptable Use</h2>
              <p>
                You may read, print and share links to NurtureCalc pages for personal, non-commercial use. You must not scrape the site at a rate that harms its availability, attempt to break its security, misrepresent NurtureCalc content as professional medical advice, or use the site for unlawful purposes.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-serif text-[#3D2C2C] pt-4">Intellectual Property</h2>
              <p>
                Unless otherwise stated, the text, calculator design and PDFs on NurtureCalc belong to NurtureCalc. Short quotations with a clear link back are welcome. Republishing whole articles, calculators or PDFs, or using them commercially, requires our written permission first.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-serif text-[#3D2C2C] pt-4">External Links and Affiliate Links</h2>
              <p>
                Some pages link to external websites and some links are affiliate links, as explained in our <Link href="/affiliate-disclosure" className="text-[#E8A0A8] underline hover:text-[#D58A92]">Affiliate Disclosure</Link>. We are not responsible for the content, accuracy or practices of external sites.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-serif text-[#3D2C2C] pt-4">Accuracy and Availability</h2>
              <p>
                We work to keep information accurate and the site available, and we correct errors when we find them, but we do not guarantee that every page is complete, current or error-free, or that the site will always be available. Content may change without notice.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-serif text-[#3D2C2C] pt-4">Limitation of Liability</h2>
              <p>
                To the fullest extent permitted by applicable law, NurtureCalc is not liable for loss or harm arising from reliance on general information or calculator estimates on this site. Nothing in these terms limits liability that cannot legally be limited.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-serif text-[#3D2C2C] pt-4">Changes to These Terms</h2>
              <p>
                We may update these terms as the site develops. The version on this page, with its last-updated date, is the current version. Continuing to use the site after an update means you accept the updated terms.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-serif text-[#3D2C2C] pt-4">Contact</h2>
              <p>
                Questions about these terms: <a href="mailto:hello@nurturecalc.com" className="text-[#E8A0A8] underline hover:text-[#D58A92]">hello@nurturecalc.com</a>.
              </p>
            </div>
          </section>
        </article>
      </main>

      <Footer />
    </div>
  );
}
