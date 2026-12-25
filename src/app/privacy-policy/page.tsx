import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy — NurtureCalc',
  description: 'NurtureCalc privacy policy. Learn how we handle data, how Google AdSense uses cookies on this site, and how to manage your ad preferences.',
  alternates: {
    canonical: '/privacy-policy',
  },
  openGraph: {
    title: 'Privacy Policy — NurtureCalc',
    description: 'NurtureCalc privacy policy. Learn how we handle data and manage your preferences.',
    url: 'https://nurturecalc.com/privacy-policy',
    type: 'website',
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#FFFDF9]">
      <Header />
      
      <main className="flex-1 max-w-4xl mx-auto w-full py-16 px-6">
        <article className="space-y-16">
          <header className="space-y-4 max-w-2xl mx-auto text-center border-b border-[#E8A0A8]/20 pb-12">
            <h1 className="text-4xl md:text-5xl tracking-tight text-[#3D2C2C] font-serif">
              Privacy <span className="text-[#E8A0A8] italic">Policy</span>
            </h1>
            <p className="font-label text-xs font-bold text-[#3D2C2C]/50 uppercase tracking-widest">
              Last updated: 25 December 2026
            </p>
          </header>

          <div className="space-y-12 text-[#3D2C2C]/80 text-lg leading-relaxed prose prose-rose max-w-none">
            
            <section className="space-y-4">
              <h2 className="text-2xl font-serif text-[#3D2C2C]">What data we collect</h2>
              <p>
                At NurtureCalc, your privacy is our priority. We do not require you to sign up, create an account, or provide personal identifiable information to use our calculators. All health calculations happen directly in your browser and are not saved to our servers.
              </p>
              <p>
                We do not run our own analytics or advertising trackers. Advertising cookies are used only through Google AdSense, and only after you accept cookies in the banner. If you decline, or make no choice, no advertising script is loaded.
              </p>
            </section>

            <section className="space-y-4 bg-[#FFFDF9] p-8 rounded-2xl border border-[#E8A0A8]/20">
              <h2 className="text-2xl font-serif text-[#3D2C2C]">Your Cookie Choice</h2>
              <p>
                When you first visit, a banner asks whether you accept advertising cookies. Accepting loads Google AdSense, which may set cookies as described below. Declining, or ignoring the banner, loads no advertising script and does not limit the calculators or guides. You can change your choice at any time with the Cookie Settings link in the footer. Your choice is stored in your browser's local storage so the banner does not ask on every page.
              </p>
            </section>

            <section className="space-y-4 bg-[#FFFDF9] p-8 rounded-2xl border border-[#E8A0A8]/20">
              <h2 className="text-2xl font-serif text-[#3D2C2C]">How Google AdSense uses cookies</h2>
              <p>
                Third party vendors, including Google, use cookies to serve ads based on your prior visits to this website or other websites (only after you have accepted cookies).
              </p>
              <ul className="list-disc pl-6 space-y-2 marker:text-[#E8A0A8]">
                <li>Google&apos;s use of advertising cookies enables it and its partners to serve ads to you based on your visit to NurtureCalc and/or other sites on the Internet.</li>
                <li>These cookies help ensure the ads you see are relevant and useful.</li>
                <li>We do not have access to or control over these third-party cookies.</li>
              </ul>
              <p className="pt-4">
                You can learn more by reading <a href="https://policies.google.com/privacy" className="text-[#E8A0A8] hover:underline transition-colors" target="_blank" rel="noopener noreferrer">Google&apos;s Privacy Policy</a>.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-serif text-[#3D2C2C]">Advertising</h2>
              <p>
                NurtureCalc uses Google AdSense to display advertisements on some pages, only after you accept advertising cookies. Google AdSense uses cookies and web beacons to serve ads based on your prior visits to this website and other websites on the internet.
              </p>
              <p>
                Google&apos;s use of advertising cookies enables it and its partners to serve ads to you based on your visit to NurtureCalc and/or other sites on the internet.
              </p>
              <p>
                You may opt out of personalised advertising by visiting <a href="http://www.aboutads.info" className="text-[#E8A0A8] hover:underline transition-colors" target="_blank" rel="noopener noreferrer">www.aboutads.info</a> or <a href="https://www.google.com/settings/ads" className="text-[#E8A0A8] hover:underline transition-colors" target="_blank" rel="noopener noreferrer">www.google.com/settings/ads</a>.
              </p>
              <p>
                For more information on how Google uses data when you use our site, visit: <a href="https://google.com/policies/privacy/partners" className="text-[#E8A0A8] hover:underline transition-colors" target="_blank" rel="noopener noreferrer">google.com/policies/privacy/partners</a>
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-serif text-[#3D2C2C]">Third Party Services</h2>
              <p>NurtureCalc uses the following third party services:</p>
              <ul className="list-disc pl-6 space-y-2 marker:text-[#E8A0A8]">
                <li>Google AdSense — for displaying advertisements, only after you accept cookies</li>
                <li>Google Search Console — for monitoring search performance in aggregate; it does not set cookies on your device through this site</li>
              </ul>
              <p>
                Each of these services has their own privacy policy governing how they use your data. We encourage you to review their respective privacy policies.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-serif text-[#3D2C2C]">How to opt out of personalized ads</h2>
              <p>
                Users may opt out of personalized advertising by visiting Google&apos;s <a href="https://myadcenter.google.com/" className="text-[#E8A0A8] hover:underline transition-colors" target="_blank" rel="noopener noreferrer">Ads Settings</a>. Alternatively, you can opt out of a third-party vendor&apos;s use of cookies for personalized advertising by visiting <a href="http://www.aboutads.info/choices/" className="text-[#E8A0A8] hover:underline transition-colors" target="_blank" rel="noopener noreferrer">www.aboutads.info</a>.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-serif text-[#3D2C2C]">Your Rights</h2>
              <p>Depending on your location you may have the right to:</p>
              <ul className="list-disc pl-6 space-y-2 marker:text-[#E8A0A8]">
                <li>Access the personal data we hold about you</li>
                <li>Request correction of inaccurate data</li>
                <li>Request deletion of your data</li>
                <li>Object to processing of your data</li>
                <li>Request restriction of processing</li>
                <li>Data portability</li>
              </ul>
              <p>
                To exercise any of these rights please contact us at <a href="mailto:hello@nurturecalc.com" className="text-[#E8A0A8] hover:underline font-medium">hello@nurturecalc.com</a>
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-serif text-[#3D2C2C]">Children&apos;s Privacy</h2>
              <p>
                NurtureCalc is designed to support mothers and parents. Our services are not directed at or intended for children under 13 years of age. We do not knowingly collect personal information from children under 13.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-serif text-[#3D2C2C]">Contact Us</h2>
              <p>
                If you have any questions or concerns about this privacy policy or our data practices, please reach out directly at <a href="mailto:hello@nurturecalc.com" className="text-[#E8A0A8] hover:underline font-medium">hello@nurturecalc.com</a>.
              </p>
            </section>

          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
