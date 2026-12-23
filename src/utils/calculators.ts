// NurtureCalc Pure Calculation Logic

// 1. Safe Postpartum Weight Loss Guidance
export function calculateSafeWeightLoss(weeks: number, isBreastfeeding: boolean) {
  if (weeks < 6) {
    return {
      maxWeeklyLoss: 0,
      recommendation: "Weight loss is not recommended during the initial 6-week postpartum recovery period while your body heals."
    };
  }
  if (isBreastfeeding && weeks < 12) {
    return {
      maxWeeklyLoss: 0.25,
      recommendation: "Up to 0.25 kg per week. Milk supply is still establishing; prioritize nutrient-dense nourishment."
    };
  }
  if (isBreastfeeding) {
    return {
      maxWeeklyLoss: 0.5,
      recommendation: "0.25 to 0.5 kg per week. Safe for established milk supply."
    };
  }
  return {
    maxWeeklyLoss: 0.75,
    recommendation: "Up to 0.75 kg per week after the 6-week recovery milestone."
  };
}

// 2. Breastfeeding Calorie Needs Estimator (TDEE)
export function calculateTDEE(weightKg: number, heightCm: number, age: number, activityLevel: number, feedingStatus: string) {
  // Mifflin-St Jeor for women
  const bmr = (10 * weightKg) + (6.25 * heightCm) - (5 * age) - 161;
  
  const baseTDEE = bmr * activityLevel;

  let bonus = 0;
  if (feedingStatus === 'exclusive') bonus = 500;
  if (feedingStatus === 'partial') bonus = 300;

  return baseTDEE + bonus;
}

// 3. Exercise Timeline
export function calculateExerciseTimeline(deliveryType: string, weeks: number, hasSymptoms: boolean) {
  if (hasSymptoms) {
    return { 
      label: "Not yet ready", 
      suggestion: "Please consult a pelvic floor physiotherapist before returning to exercise. Symptoms indicate your core/pelvic systems need expert support.",
      color: "text-[#E8A0A8]" 
    };
  }

  if (deliveryType === 'vaginal') {
    if (weeks < 6) return { label: "Not yet ready", suggestion: "Gentle walking and deep breathing only.", color: "text-[#E8A0A8]" };
    if (weeks <= 12) return { label: "Gentle start", suggestion: "Walking, stretching, postnatal yoga.", color: "text-yellow-600" };
  } else {
    if (weeks < 8) return { label: "Not yet ready", suggestion: "Short walks to promote circulation only.", color: "text-[#E8A0A8]" };
    if (weeks <= 12) return { label: "Gentle start", suggestion: "Low impact bodyweight movements only.", color: "text-yellow-600" };
  }

  if (weeks <= 20) return { label: "Building up", suggestion: "Add structured bodyweight exercises or light resistance.", color: "text-blue-600" };
  
  return { label: "Full return", suggestion: "Listen to your body as you gradually reintroduce previous activities and intensity.", color: "text-green-600" };
}

// 4. Pelvic Floor Quiz
export function calculatePelvicFloor(score: number) {
  if (score <= 7) return { 
    stage: "Early Recovery", 
    message: "Your pelvic floor needs dedicated support. We highly recommend seeing a pelvic floor physiotherapist for a personalized assessment." 
  };
  if (score <= 11) return { 
    stage: "Progressing", 
    message: "You are making progress but still experiencing vulnerability. Focus on gentle connection and consider a check-up with a physiotherapist." 
  };
  if (score <= 14) return { 
    stage: "Good Progress", 
    message: "Your recovery is on a positive track. Continue with consistent core connection and gradual load introduction." 
  };
  return { 
    stage: "Strong Recovery", 
    message: "Excellent! Your symptoms suggest a competent pelvic floor. Continue maintaining strength as you increase activity." 
  };
}
