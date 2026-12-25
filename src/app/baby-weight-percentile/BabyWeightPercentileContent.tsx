"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { Input } from "@/components/Input";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { useUnitSystem } from "@/context/UnitContext";
import UnitToggle from "@/components/UnitToggle";
import { calculateBabyWeightPercentile, BabyPercentileResult } from "@/utils/babyPercentileEngine";

export default function BabyWeightPercentileContent() {
  const { system } = useUnitSystem();
  const [prevSystem, setPrevSystem] = useState(system);

  const [sex, setSex] = useState<"boy" | "girl">("boy");
  const [weeks, setWeeks] = useState("");
  const [days, setDays] = useState("");
  
  // Authoritative measurement storage: last user-entered text and its entry unit
  const [authText, setAuthText] = useState("");
  const [authUnit, setAuthUnit] = useState<"metric" | "imperial">(system as "metric" | "imperial");

  const [result, setResult] = useState<BabyPercentileResult | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);

  // Clear results whenever the selected unit changes
  useEffect(() => {
    if (prevSystem !== system) {
      setResult(null);
      setValidationError(null);
      setPrevSystem(system);
    }
  }, [system, prevSystem]);

  // Derive displayed weight value for the current system from authoritative measurement
  const getDisplayWeight = () => {
    if (!authText || authText.trim() === "") return "";
    if (authUnit === system) return authText;
    const num = parseFloat(authText);
    if (isNaN(num)) return authText;
    if (system === "imperial" && authUnit === "metric") {
      // kg -> lbs: 1 lb = 0.45359237 kg => lbs = kg / 0.45359237
      return (num / 0.45359237).toString();
    } else if (system === "metric" && authUnit === "imperial") {
      // lbs -> kg: kg = lbs * 0.45359237
      return (num * 0.45359237).toString();
    }
    return authText;
  };

  const handleWeightChange = (val: string) => {
    setAuthText(val);
    setAuthUnit(system as "metric" | "imperial");
    setResult(null);
    setValidationError(null);
  };

  const handleWeeksChange = (val: string) => {
    setWeeks(val);
    setResult(null);
    setValidationError(null);
  };

  const handleDaysChange = (val: string) => {
    setDays(val);
    setResult(null);
    setValidationError(null);
  };

  const handleSexChange = (newSex: "boy" | "girl") => {
    setSex(newSex);
    setResult(null);
    setValidationError(null);
  };

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    setResult(null);
    setValidationError(null);

    if (weeks.trim() === "" || days.trim() === "" || authText.trim() === "") {
      setValidationError("Please fill in all fields (weeks, days, and weight).");
      return;
    }

    if (!/^\d+$/.test(weeks.trim()) || !/^\d+$/.test(days.trim())) {
      setValidationError("Age in weeks and days must be whole numbers.");
      return;
    }

    const wInt = parseInt(weeks.trim(), 10);
    const dInt = parseInt(days.trim(), 10);

    if (dInt > 6) {
      setValidationError("Additional days cannot exceed 6 days (7 days equals 1 week).");
      return;
    }

    const ageDays = wInt * 7 + dInt;

    if (ageDays < 0 || ageDays > 364) {
      setValidationError("Total age must be between 0 and 364 completed days (up to 52 weeks exactly).");
      return;
    }

    const weightNum = parseFloat(authText.trim());
    if (isNaN(weightNum) || !isFinite(weightNum) || weightNum <= 0) {
      setValidationError("Please enter a valid positive weight greater than zero.");
      return;
    }

    // Calculate kilograms from authoritative value using exact conversion: 1 lb = 0.45359237 kg
    const weightKg = authUnit === "imperial" ? weightNum * 0.45359237 : weightNum;

    const calcResult = calculateBabyWeightPercentile({
      ageDays,
      weightKg,
      sex,
    });

    setResult(calcResult);
  };

  const handleReset = () => {
    setWeeks("");
    setDays("");
    setAuthText("");
    setAuthUnit(system as "metric" | "imperial");
    setResult(null);
    setValidationError(null);
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#FFFDF9]">
      <Header />
      
      <main className="flex-1 max-w-4xl mx-auto w-full py-16 px-6 space-y-12">
        <nav>
          <Link href="/#calculators" className="font-label text-xs font-bold text-[#E8A0A8] flex items-center gap-2 hover:underline">
            ← BACK TO CALCULATORS
          </Link>
        </nav>

        <header className="space-y-4 max-w-2xl">
          <h1 className="text-4xl md:text-5xl tracking-tight text-[#3D2C2C] font-serif">
            Baby Weight Percentile <span className="text-[#E8A0A8] italic">Calculator</span>
          </h1>
          <p className="text-[#3D2C2C]/70 text-lg leading-relaxed">
            Estimate an infant&apos;s weight-for-age percentile from birth up to 52 weeks using official World Health Organization (WHO) Child Growth Standards.
          </p>
        </header>

        <div className="flex justify-end w-full max-w-4xl">
          <UnitToggle />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl">
          <Card className="space-y-8 bg-white border border-[#E8A0A8]/10 shadow-[0_10px_40px_rgba(232,160,168,0.1)]">
            <form onSubmit={handleCalculate} className="space-y-6">
              <div className="space-y-3">
                <label className="block text-sm font-medium text-[#3D2C2C]">
                  Biological Sex Reference
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => handleSexChange("boy")}
                    className={`py-3 px-4 rounded-xl border text-sm font-medium transition-all ${
                      sex === "boy"
                        ? "bg-[#3D2C2C] text-white border-[#3D2C2C] shadow-sm"
                        : "bg-[#FFFDF9] text-[#3D2C2C] border-[#E7E3DE] hover:bg-neutral-50"
                    }`}
                  >
                    Boy Reference
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSexChange("girl")}
                    className={`py-3 px-4 rounded-xl border text-sm font-medium transition-all ${
                      sex === "girl"
                        ? "bg-[#3D2C2C] text-white border-[#3D2C2C] shadow-sm"
                        : "bg-[#FFFDF9] text-[#3D2C2C] border-[#E7E3DE] hover:bg-neutral-50"
                    }`}
                  >
                    Girl Reference
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="weeks-input" className="block text-sm font-medium text-[#3D2C2C] mb-2">
                    Age (Weeks)
                  </label>
                  <Input
                    id="weeks-input"
                    type="number"
                    min="0"
                    max="52"
                    step="1"
                    placeholder="e.g. 0"
                    value={weeks}
                    onChange={(e) => handleWeeksChange(e.target.value)}
                  />
                  <span className="text-xs text-[#6B6B6B] mt-1 block">0 to 52 weeks</span>
                </div>
                <div>
                  <label htmlFor="days-input" className="block text-sm font-medium text-[#3D2C2C] mb-2">
                    Additional Days
                  </label>
                  <Input
                    id="days-input"
                    type="number"
                    min="0"
                    max="6"
                    step="1"
                    placeholder="e.g. 0"
                    value={days}
                    onChange={(e) => handleDaysChange(e.target.value)}
                  />
                  <span className="text-xs text-[#6B6B6B] mt-1 block">0 to 6 days</span>
                </div>
              </div>

              <div>
                <label htmlFor="weight-input" className="block text-sm font-medium text-[#3D2C2C] mb-2">
                  Weight ({system === "imperial" ? "lbs" : "kg"})
                </label>
                <Input
                  id="weight-input"
                  type="number"
                  step="any"
                  min="0.1"
                  placeholder={system === "imperial" ? "e.g. 7.37" : "e.g. 3.3464"}
                  value={getDisplayWeight()}
                  onChange={(e) => handleWeightChange(e.target.value)}
                />
                <span className="text-xs text-[#6B6B6B] mt-1 block">
                  {system === "imperial" ? "Enter weight in pounds (lbs)" : "Enter weight in kilograms (kg)"}
                </span>
              </div>

              {validationError && (
                <div className="p-4 bg-rose-50 border border-rose-200 rounded-2xl text-rose-800 text-sm" role="alert">
                  {validationError}
                </div>
              )}

              <div className="flex gap-4 pt-2">
                <Button type="submit" className="flex-1 bg-[#3D2C2C] hover:bg-[#2A1E1E] text-white">
                  Calculate Percentile
                </Button>
                <Button type="button" variant="secondary" onClick={handleReset}>
                  Reset
                </Button>
              </div>
            </form>
          </Card>

          <div className="space-y-6">
            <Card className="bg-white border border-[#E8A0A8]/10 shadow-[0_10px_40px_rgba(232,160,168,0.1)] p-8 space-y-6">
              <h2 className="text-2xl font-serif text-[#3D2C2C]">Results</h2>
              
              <div aria-live="polite" className="space-y-4">
                {!result && !validationError && (
                  <p className="text-[#3D2C2C]/60 text-sm leading-relaxed">
                    Enter your baby&apos;s biological sex, age (up to 52 weeks), and weight to calculate their weight-for-age percentile against WHO standards.
                  </p>
                )}

                {result?.status === "within_range" && result.percentile !== null && (
                  <div className="space-y-4">
                    <div className="p-6 bg-[#F9E4E8]/40 rounded-2xl border border-[#E8A0A8]/20 space-y-2">
                      <div className="text-4xl font-serif text-[#3D2C2C]">
                        Percentile: {result.percentile.toFixed(1)}
                      </div>
                      <p className="text-xs text-[#3D2C2C]/70 pt-1">
                        Z-score: {result.zScore?.toFixed(2)}
                      </p>
                    </div>
                    <p className="text-xs text-[#3D2C2C]/70 leading-relaxed">
                      A weight percentile compares an infant&apos;s measurement to WHO reference standards for the same age and sex. Individual growth trajectories matter more than any single number.
                    </p>
                  </div>
                )}

                {result?.status === "out_of_range" && (
                  <div className="p-6 bg-amber-50 border border-amber-200 rounded-2xl space-y-3">
                    <h3 className="font-serif text-amber-900 font-medium">Outside Numerical Reporting Range</h3>
                    <p className="text-sm text-amber-900/80 leading-relaxed">
                      {result.message}
                    </p>
                  </div>
                )}

                {result?.status === "reference_error" && (
                  <div className="p-6 bg-rose-50 border border-rose-200 rounded-2xl space-y-3">
                    <h3 className="font-serif text-rose-900 font-medium">Calculation Error</h3>
                    <p className="text-sm text-rose-900/80 leading-relaxed">
                      {result.message}
                    </p>
                  </div>
                )}
              </div>
            </Card>

            <div className="p-6 bg-amber-50/50 rounded-2xl border border-amber-200/60 space-y-3">
              <h3 className="font-serif text-[#3D2C2C] text-base">Prematurity Notice</h3>
              <p className="text-xs text-[#3D2C2C]/80 leading-relaxed">
                Growth assessments for premature infants require corrected age (adjusting for weeks born early) or consultation with a qualified healthcare professional.
              </p>
            </div>
          </div>
        </div>

        <section className="mt-16 max-w-3xl space-y-6">
          <h2 className="text-2xl font-serif text-[#3D2C2C]">Methodology & References</h2>
          <div className="text-[#3D2C2C]/80 leading-relaxed space-y-4 text-base">
            <p>
              Calculations are based on the World Health Organization (WHO) Child Growth Standards LMS parameters (Box-Cox power L, Median M, and Generalized Coefficient of Variation S) for weight-for-age from birth to 52 completed weeks.
            </p>
            <p>
              Official reference dataset and documentation:{" "}
              <a
                href="https://www.who.int/tools/child-growth-standards/standards/weight-for-age"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#E8A0A8] underline hover:text-[#D58A92]"
              >
                WHO Child Growth Standards — Weight-for-Age
              </a>.
            </p>
          </div>
        </section>

        <section className="mt-16 max-w-3xl space-y-4">
          <h2 className="text-2xl font-serif text-[#3D2C2C]">Worked Example and Limits</h2>
          <p className="text-[#3D2C2C]/80 leading-relaxed text-lg">
            Worked example: a girl aged 12 weeks and 0 days weighing 5.8 kg is at about the 56.1 percentile (z-score 0.15) on WHO weight-for-age standards. That means about 56 of 100 girls of the same age in the WHO reference population weigh less, and about 44 weigh more. It does not mean she is &apos;56 percent healthy&apos; &mdash; there is no ideal percentile.
          </p>
          <p className="text-[#3D2C2C]/80 leading-relaxed text-lg">
            How to read the result: a single percentile matters less than the pattern over time, together with feeding, length, development and how your baby seems. Babies commonly move within a band of percentiles; crossing lines repeatedly, poor feeding, or weight loss should be discussed with your midwife, health visitor or paediatrician.
          </p>
          <p className="text-[#3D2C2C]/80 leading-relaxed text-lg">
            Limits: this calculator covers weight-for-age from birth to 52 completed weeks for boys and girls, using WHO LMS reference data. It does not adjust for prematurity &mdash; premature babies need corrected age and professional growth monitoring &mdash; and it does not assess length, head circumference, body composition or health. Results outside the numerical reporting range are shown without a precise percentile, because small measurement differences matter greatly at the extremes. Weighing conditions (clothing, scales, timing) can shift a result.
          </p>
        </section>

        <section className="max-w-3xl space-y-4 pb-12">
          <h2 className="text-2xl font-serif text-[#3D2C2C]">Frequently asked questions</h2>
          <div className="space-y-3">
            <details className="bg-[#F9E4E8]/50 rounded-2xl overflow-hidden group">
              <summary className="cursor-pointer px-6 py-4 font-serif text-[#3D2C2C] text-lg flex items-center justify-between select-none list-none [&::-webkit-details-marker]:hidden">
                What is a healthy weight percentile for a baby?
                <span className="text-[#E8A0A8] ml-4 shrink-0 transition-transform duration-200 group-open:rotate-180">▾</span>
              </summary>
              <div className="px-6 pb-5 text-[#3D2C2C]/80 leading-relaxed">
                Any percentile from the 3rd to the 97th can be healthy for an individual baby. There is no single ideal percentile. What matters most is that your baby follows a consistent curve over time and is feeding well.
              </div>
            </details>

            <details className="bg-[#F9E4E8]/50 rounded-2xl overflow-hidden group">
              <summary className="cursor-pointer px-6 py-4 font-serif text-[#3D2C2C] text-lg flex items-center justify-between select-none list-none [&::-webkit-details-marker]:hidden">
                Does a low percentile mean my baby is underweight?
                <span className="text-[#E8A0A8] ml-4 shrink-0 transition-transform duration-200 group-open:rotate-180">▾</span>
              </summary>
              <div className="px-6 pb-5 text-[#3D2C2C]/80 leading-relaxed">
                Not by itself. A baby tracking steadily along a lower percentile, feeding well and developing as expected, may be growing normally for them. Concern rises when weight gain slows, stops or reverses, or feeding is difficult &mdash; discuss the chart, not just one number, with a professional.
              </div>
            </details>

            <details className="bg-[#F9E4E8]/50 rounded-2xl overflow-hidden group">
              <summary className="cursor-pointer px-6 py-4 font-serif text-[#3D2C2C] text-lg flex items-center justify-between select-none list-none [&::-webkit-details-marker]:hidden">
                How often should I weigh my baby?
                <span className="text-[#E8A0A8] ml-4 shrink-0 transition-transform duration-200 group-open:rotate-180">▾</span>
              </summary>
              <div className="px-6 pb-5 text-[#3D2C2C]/80 leading-relaxed">
                Follow your local child-health schedule rather than weighing daily. Frequent home weighing mostly measures feeding and clothing differences and can cause unnecessary worry. If you are concerned about growth, ask for a professional weigh-in and chart review.
              </div>
            </details>
          </div>
          <p className="text-sm text-[#3D2C2C]/70 pt-4">
            Published by the NurtureCalc Editorial Team. Last reviewed: 25 December 2026. This page is general educational information, not medical advice, and is not reviewed by a clinician. See our <Link href="/medical-disclaimer/" className="text-[#E8A0A8] underline underline-offset-2 hover:text-[#D58A92] transition-colors">Medical Disclaimer</Link>.
          </p>
        </section>
      </main>

      <Footer />
    </div>
  );
}
