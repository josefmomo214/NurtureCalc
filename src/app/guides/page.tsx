import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { Metadata } from "next";
import { guides } from "@/data/guides";

export function generateMetadata(): Metadata {
  const title = "Free Printable Guides — Postpartum Recovery Resources | NurtureCalc";
  const description = "Free printable postpartum guides from NurtureCalc, with links to the related calculators and articles. No sign-up or email required.";

  return {
    title,
    description,
    alternates: {
      canonical: "/guides",
    },
    openGraph: {
      title,
      description,
      url: "https://nurturecalc.com/guides",
      type: "website",
    },
  };
}

export default function GuidesHub() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://nurturecalc.com/" },
      { "@type": "ListItem", "position": 2, "name": "Free Guides", "item": "https://nurturecalc.com/guides/" }
    ]
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#FFFDF9]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Header />

      <main className="flex-1 max-w-5xl mx-auto w-full py-16 px-6">
        <header className="space-y-4 text-center border-b border-[#E8A0A8]/20 pb-12 mb-12">
          <h1 className="text-4xl md:text-5xl tracking-tight text-[#3D2C2C] font-serif">
            Free Printable Guides
          </h1>
          <p className="text-[#E8A0A8] text-xl font-serif italic max-w-2xl mx-auto">
            Two short printable guides you can save or print. No sign-up, no email address, and no account — just the PDF and links to the related calculator or guide.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {guides.map((guide) => (
            <div
              key={guide.slug}
              className="bg-[#FFFDF9] rounded-2xl p-6 shadow-[0_4px_20px_rgba(232,160,168,0.12)] hover:shadow-[0_10px_40px_rgba(232,160,168,0.3)] transition-shadow duration-300 flex flex-col"
            >
              <span className="font-label uppercase tracking-wider text-xs text-[#E8A0A8] font-bold mb-3">
                Free PDF · {guide.pageCount} pages
              </span>

              <h2 className="font-serif text-xl text-[#3D2C2C] mb-3">
                {guide.title}
              </h2>

              <p className="text-[#3D2C2C]/70 leading-relaxed mb-8 flex-1">
                {guide.description}
              </p>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                <a
                  href={`/guides/${guide.filename}`}
                  download
                  className="inline-block bg-[#E8A0A8] hover:bg-[#D58A92] text-white px-6 py-3 rounded-full font-label uppercase tracking-widest text-xs font-bold transition-all hover:scale-105 shadow-lg shadow-[#E8A0A8]/20"
                >
                  Download PDF →
                </a>
                <Link
                  href={guide.relatedCalculatorUrl}
                  className="font-label uppercase tracking-widest text-[#E8A0A8] hover:text-[#D58A92] font-bold text-xs transition-colors"
                >
                  {guide.slug === "breastfeeding-weight-loss-truth" ? "Read the related guide →" : `Try the ${guide.relatedCalculatorName} →`}
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Start With a Calculator or Guide Section */}
        <section className="bg-white rounded-3xl p-8 md:p-12 border border-[#E8A0A8]/20 shadow-sm space-y-6">
          <h2 className="text-2xl md:text-3xl font-serif text-[#3D2C2C]">
            Start With a Calculator or Guide
          </h2>
          <p className="text-[#3D2C2C]/80 leading-relaxed text-base">
            The PDFs are summaries. For a number based on your own situation, use the related calculator; for the full explanation and sources, read the linked guide. Neither replaces advice from your midwife, health visitor or doctor.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
            <Link href="/breastfeeding-calories/" className="p-4 rounded-2xl bg-[#FFFDF9] border border-[#E8A0A8]/10 hover:border-[#E8A0A8]/40 transition-colors block text-sm font-label font-bold text-[#3D2C2C]">
              Breastfeeding Calorie Needs Estimator →
            </Link>
            <Link href="/safe-weight-loss/" className="p-4 rounded-2xl bg-[#FFFDF9] border border-[#E8A0A8]/10 hover:border-[#E8A0A8]/40 transition-colors block text-sm font-label font-bold text-[#3D2C2C]">
              Safe Postpartum Weight Loss Guide →
            </Link>
            <Link href="/pelvic-floor-recovery/" className="p-4 rounded-2xl bg-[#FFFDF9] border border-[#E8A0A8]/10 hover:border-[#E8A0A8]/40 transition-colors block text-sm font-label font-bold text-[#3D2C2C]">
              Pelvic Floor Recovery Estimator →
            </Link>
            <Link href="/baby-weight-percentile/" className="p-4 rounded-2xl bg-[#FFFDF9] border border-[#E8A0A8]/10 hover:border-[#E8A0A8]/40 transition-colors block text-sm font-label font-bold text-[#3D2C2C]">
              Baby Weight Percentile Calculator →
            </Link>
            <Link href="/blog/safe-weight-loss-breastfeeding/" className="p-4 rounded-2xl bg-[#FFFDF9] border border-[#E8A0A8]/10 hover:border-[#E8A0A8]/40 transition-colors block text-sm font-label font-bold text-[#3D2C2C]">
              Safe Weight Loss While Breastfeeding: What the Evidence Shows →
            </Link>
            <Link href="/blog/pelvic-floor-after-birth/" className="p-4 rounded-2xl bg-[#FFFDF9] border border-[#E8A0A8]/10 hover:border-[#E8A0A8]/40 transition-colors block text-sm font-label font-bold text-[#3D2C2C]">
              Pelvic Floor Recovery After Birth: What to Expect Week by Week →
            </Link>
          </div>
          <div className="pt-6 border-t border-[#E8A0A8]/20">
            <p className="text-xs text-[#3D2C2C]/60 leading-relaxed italic">
              Published by the NurtureCalc Editorial Team. These guides are general educational information, not medical advice, and are not reviewed by a clinician. If a PDF and a calculator page ever disagree, follow the calculator page and email hello@nurturecalc.com so we can correct the PDF.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
