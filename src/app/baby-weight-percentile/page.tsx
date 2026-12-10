import { Metadata } from 'next';
import BabyWeightPercentileContent from './BabyWeightPercentileContent';

export const metadata: Metadata = {
  title: 'Baby Weight Percentile Calculator & WHO Growth Standards | NurtureCalc',
  description: "Calculate your baby's weight-for-age percentile using official WHO Child Growth Standards (0 to 52 weeks).",
  alternates: {
    canonical: '/baby-weight-percentile',
  },
  openGraph: {
    title: 'Baby Weight Percentile Calculator & WHO Growth Standards | NurtureCalc',
    description: "Calculate your baby's weight-for-age percentile using official WHO Child Growth Standards (0 to 52 weeks).",
    url: 'https://nurturecalc.com/baby-weight-percentile',
    type: 'website',
  },
};

export default function BabyWeightPercentile() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What is a healthy weight percentile for a baby?",
        "acceptedAnswer": { "@type": "Answer", "text": "Any percentile from the 3rd to the 97th can be healthy for an individual baby. There is no single ideal percentile. What matters most is that your baby follows a consistent curve over time and is feeding well." }
      },
      {
        "@type": "Question",
        "name": "What age range does this calculator support?",
        "acceptedAnswer": { "@type": "Answer", "text": "This calculator supports infants from birth up to 52 weeks of age (0 to 364 completed days) using WHO Child Growth Standards." }
      }
    ]
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://nurturecalc.com/" },
      { "@type": "ListItem", "position": 2, "name": "Baby Weight Percentile Calculator", "item": "https://nurturecalc.com/baby-weight-percentile/" }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <BabyWeightPercentileContent />
    </>
  );
}
