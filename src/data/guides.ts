export interface Guide {
  slug: string
  title: string
  filename: string
  description: string
  pageCount: number
  relatedCalculatorUrl: string
  relatedCalculatorName: string
}

export const guides: Guide[] = [
  {
    slug: "breastfeeding-weight-loss-truth",
    title: "Breastfeeding and Gradual Postpartum Weight Loss",
    filename: "breastfeeding-weight-loss-truth.pdf",
    description: "How gradual postpartum weight change works while breastfeeding, why eating enough matters for milk supply, and the signs to discuss with your midwife or doctor.",
    pageCount: 4,
    relatedCalculatorUrl: "/safe-weight-loss/",
    relatedCalculatorName: "Safe Postpartum Weight Loss Guide"
  },
  {
    slug: "pelvic-floor-recovery-guide",
    title: "Pelvic Floor Recovery: What Actually Helps",
    filename: "pelvic-floor-recovery-guide.pdf",
    description: "How long recovery actually takes, why Kegels aren't always the answer, and the honest signs it's time to see a specialist.",
    pageCount: 4,
    relatedCalculatorUrl: "/pelvic-floor-recovery/",
    relatedCalculatorName: "Pelvic Floor Recovery Estimator"
  }
]
