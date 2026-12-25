import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Medical Disclaimer | NurtureCalc",
  description: "NurtureCalc provides general postpartum education, not medical advice. Read the limits of our calculators and articles, and when to seek professional or urgent care.",
  alternates: {
    canonical: "/medical-disclaimer",
  },
  openGraph: {
    title: "Medical Disclaimer | NurtureCalc",
    description: "NurtureCalc provides general postpartum education, not medical advice. Read the limits of our calculators and articles, and when to seek professional or urgent care.",
    url: 'https://nurturecalc.com/medical-disclaimer',
    type: 'website',
  },
};

export default function MedicalDisclaimerPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#FFFDF9]">
      <Header />
      
      <main className="flex-1 max-w-4xl mx-auto w-full py-16 px-6">
        <article className="prose prose-rose lg:prose-xl max-w-none text-[#3D2C2C]/80 font-sans leading-relaxed">
          <header className="mb-12 border-b border-[#E8A0A8]/20 pb-8 text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-serif text-[#3D2C2C] leading-tight">
              Medical Disclaimer
            </h1>
            <p className="text-sm font-label uppercase tracking-widest text-[#E8A0A8] font-bold">
              Last updated: 23 December 2026
            </p>
          </header>

          <section className="bg-white p-8 md:p-12 rounded-[2rem] border border-[#E8A0A8]/10 shadow-sm text-lg leading-relaxed space-y-8">
            <div className="space-y-4">
              <p>
                NurtureCalc publishes general educational information about postpartum recovery and baby growth. It is not medical advice, and using this site does not create a clinician–patient relationship.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-serif text-[#3D2C2C] pt-4">Who Publishes This Site</h2>
              <p>
                NurtureCalc is published by the NurtureCalc Editorial Team. We are not doctors, midwives, physiotherapists or dietitians, and our content is not reviewed by a clinician. We research published guidance from public-health bodies and professional organisations and name the method and sources on calculator and article pages, but that research is not a substitute for professional judgement about you or your baby. How we research and correct content is described in our <Link href="/editorial-standards/" className="text-[#E8A0A8] underline hover:text-[#D58A92]">Editorial Standards</Link>.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-serif text-[#3D2C2C] pt-4">Calculators Give Estimates</h2>
              <p>
                Each calculator applies a published formula or guideline to the numbers you enter. Results are estimates with limits: they cannot examine you, know your medical history, or account for complications, medication, prematurity or individual variation unless the page says so. Treat every result as a starting point for a conversation with a professional, not as an instruction.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-serif text-[#3D2C2C] pt-4">When to Seek Care Promptly</h2>
              <p>
                Seek prompt professional or urgent care, rather than relying on this site, for symptoms such as heavy bleeding, fever, severe pain, chest pain or breathlessness, thoughts of harming yourself, a baby who is feeding poorly, unusually sleepy, losing weight, or showing signs of dehydration or illness, or any symptom that worries you. If you believe there is an emergency, contact your local emergency services.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-serif text-[#3D2C2C] pt-4">Baby Growth Information</h2>
              <p>
                Baby weight percentile results compare one weight measurement with World Health Organization reference data. A single percentile does not diagnose growth problems; trends over time, feeding, development and examination matter more. Discuss your baby&apos;s growth chart with your midwife, health visitor or paediatrician.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-serif text-[#3D2C2C] pt-4">No Guarantee</h2>
              <p>
                We aim for accuracy and correct errors when found, but medical guidance changes and mistakes are possible. We do not guarantee that content is complete or current. If you spot an error, email <a href="mailto:hello@nurturecalc.com" className="text-[#E8A0A8] underline hover:text-[#D58A92]">hello@nurturecalc.com</a>.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-serif text-[#3D2C2C] pt-4">Your Responsibility</h2>
              <p>
                Decisions about your health and your baby&apos;s health remain yours, made with qualified professionals who know your situation. Never delay seeking care because of something you read on NurtureCalc.
              </p>
            </div>
          </section>
        </article>
      </main>

      <Footer />
    </div>
  );
}
