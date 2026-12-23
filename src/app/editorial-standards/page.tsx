import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Editorial Standards | NurtureCalc',
  description: 'How NurtureCalc researches its postpartum calculators and guides, the sources it uses, and the limits of its editorial review.',
  alternates: {
    canonical: '/editorial-standards',
  },
};

export default function EditorialStandardsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Editorial Standards",
    "description": "How NurtureCalc researches postpartum health content, the sources it uses, and the limits of its editorial review.",
    "url": "https://nurturecalc.com/editorial-standards"
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#FFFDF9]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      
      <main className="flex-1 max-w-4xl mx-auto w-full py-16 px-6">
        <article className="prose prose-rose lg:prose-xl max-w-none text-[#3D2C2C]/80 font-sans leading-relaxed">
          <header className="mb-16 not-prose border-b border-[#E8A0A8]/20 pb-12 text-center">
            <h1 className="text-4xl md:text-6xl font-serif text-[#3D2C2C] leading-tight mb-6">
              Editorial Standards
            </h1>
            <p className="text-[#E8A0A8] text-xl font-serif italic">
              How we research, what we can check, and what we cannot.
            </p>
          </header>

          <section className="space-y-6">
            <p className="text-xl font-serif italic text-[#3D2C2C] mb-8 border-l-4 border-[#E8A0A8]/30 pl-8 py-2">
              NurtureCalc is published by the NurtureCalc Editorial Team. We are not clinicians and our content is not reviewed by a doctor, midwife, physiotherapist or dietitian. Our job is narrower: research published guidance carefully, show the method and sources behind each tool, state the limits plainly, and correct mistakes openly.
            </p>

            <h2 className="text-3xl font-serif text-[#3D2C2C] mt-12 mb-6">Our Sourcing Standards</h2>
            <p>
              We start from published guidance by public-health bodies and professional organisations, and from the primary formula or dataset behind a calculator where one exists. Depending on the topic, that includes:
            </p>
            <ul>
              <li><strong>World Health Organization (WHO)</strong> guidance on infant growth and nutrition.</li>
              <li><strong>National Health Service (NHS)</strong> postnatal guidance.</li>
              <li><strong>American College of Obstetricians and Gynecologists (ACOG)</strong> postpartum guidance.</li>
              <li><strong>Academy of Breastfeeding Medicine (ABM)</strong> breastfeeding guidance.</li>
              <li>Published research where an article cites it.</li>
            </ul>

            <h2 className="text-3xl font-serif text-[#3D2C2C] mt-12 mb-6">Accuracy Checks and Their Limits</h2>
            <p>
              Before publishing a calculator, we check the formula or reference data against the source named on its page, test normal, boundary and invalid inputs, and include a worked example where that helps. Before publishing a guide, we check factual claims against the sources cited on that page.
            </p>
            <p>
              These are editorial checks, not medical review. They cannot tell whether a result is right for you. NurtureCalc does not diagnose, treat or prescribe, and a calculator result is never a reason to delay contacting your midwife, health visitor, doctor or urgent care.
            </p>

            <h2 className="text-3xl font-serif text-[#3D2C2C] mt-12 mb-6">Content Update Policy</h2>
            <p>
              Guidance changes. We review calculator methods and core guides when a source organisation updates relevant guidance, when a reader reports an error, and during periodic site reviews. When we make a material correction, we update the page's revision date. If you spot an error, email hello@nurturecalc.com with the page address.
            </p>

            <div className="bg-[#FCE4E8]/30 p-8 md:p-12 rounded-3xl mt-12 not-prose border border-[#E8A0A8]/10">
              <h2 className="text-2xl font-serif text-[#3D2C2C] mb-4 text-center">Important Limits</h2>
              <p className="text-[#3D2C2C]/80 leading-relaxed italic text-center">
                NurtureCalc provides general educational information and calculator estimates. It is not medical advice, diagnosis or treatment, and it is not reviewed by a clinician. Always seek advice from your midwife, health visitor, doctor or other qualified professional about your own situation, and contact urgent care or emergency services if you are worried about urgent symptoms.
              </p>
            </div>
          </section>
        </article>
      </main>

      <Footer />
    </div>
  );
}
