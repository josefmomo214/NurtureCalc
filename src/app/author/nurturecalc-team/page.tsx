import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'NurtureCalc Editorial Team — Who Publishes NurtureCalc | NurtureCalc',
  description: 'Who publishes NurtureCalc, how its postpartum calculators and guides are researched, and the limits of its editorial review.',
  alternates: {
    canonical: '/author/nurturecalc-team',
  },
  openGraph: {
    title: 'NurtureCalc Editorial Team — Who Publishes NurtureCalc | NurtureCalc',
    description: 'Who publishes NurtureCalc, how its postpartum calculators and guides are researched, and the limits of its editorial review.',
    url: 'https://nurturecalc.com/author/nurturecalc-team',
    type: 'website',
  },
};

export default function AuthorPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "NurtureCalc Editorial Team",
    "url": "https://nurturecalc.com/author/nurturecalc-team/",
    "description": "The publishing label for NurtureCalc's postpartum calculators and guides. Content is researched from published public-health guidance and is not reviewed by a clinician."
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#FFFDF9]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      
      <main className="flex-1 max-w-4xl mx-auto w-full py-16 px-6">
        <article className="space-y-16">
          <header className="space-y-6 text-center max-w-2xl mx-auto">
            <h1 className="text-4xl md:text-6xl tracking-tight text-[#3D2C2C] font-serif">
              The NurtureCalc Editorial Team
            </h1>
            <p className="text-[#E8A0A8] text-xl md:text-2xl font-serif italic">
              Free postpartum calculators and guides, researched from published guidance and written in plain language.
            </p>
          </header>

          {/* Team Methodology */}
          <section className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-[#E8A0A8]/10 space-y-6">
            <h2 className="text-2xl font-serif text-[#3D2C2C]">Our Content Methodology</h2>
            <p className="text-[#3D2C2C]/70 leading-relaxed">
              NurtureCalc Editorial Team is the publishing label for this site. We are not doctors, midwives, physiotherapists or dietitians, and our content is not reviewed by a clinician. We research published guidance from public-health bodies and professional organisations, explain the method behind each calculator, and link to the sources so you can check them yourself.
            </p>
            <p className="text-[#3D2C2C]/70 leading-relaxed">
              Where a calculator uses a published formula or reference dataset, the calculator page names it. Where guidance differs between organisations or depends on your own recovery, we say so and point you to your midwife, health visitor or doctor. Read more in our <a href="/editorial-standards" className="text-[#E8A0A8] hover:underline font-bold">Editorial Standards</a>.
            </p>
          </section>

          {/* Primary Sources */}
          <section className="space-y-8">
            <div className="text-center md:text-left">
              <h2 className="text-3xl font-serif text-[#3D2C2C]">Sources We Start From</h2>
              <p className="text-[#3D2C2C]/60 mt-2">Depending on the topic, we start from published guidance such as:</p>
            </div>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                "World Health Organization (WHO) Growth References",
                "National Health Service (NHS) Postnatal Pathways",
                "American College of Obstetricians and Gynecologists (ACOG)",
                "Academy of Breastfeeding Medicine (ABM)",
                "La Leche League International",
                "Published research cited on the relevant article or calculator page"
              ].map((source, index) => (
                <li key={index} className="flex items-start gap-3 p-4 bg-white rounded-2xl border border-[#E8A0A8]/10 text-[#3D2C2C]/80">
                  <span className="text-[#E8A0A8] mt-1">•</span>
                  <span>{source}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Advisory Note */}
          <section className="bg-[#FCE4E8]/30 p-8 md:p-12 rounded-3xl space-y-4">
            <h2 className="text-2xl font-serif text-[#3D2C2C]">Trust & Transparency</h2>
            <p className="text-[#3D2C2C]/80 leading-relaxed italic">
              We check calculator inputs, formulas and worked examples against the sources named on each tool page, and we correct errors when readers report them. NurtureCalc is an independent educational resource. It supports, and never replaces, advice from your own doctor, midwife, health visitor or other qualified professional. Corrections and questions: hello@nurturecalc.com.
            </p>
          </section>
        </article>
      </main>

      <Footer />
    </div>
  );
}
