/**
 * Egypt Travel Planner - World-Class Trip Planning System
 * Intelligence Engines Module
 */

/**
 * Trip Viability Engine
 * Purpose: Is this plan realistic or problematic?
 * Checks: Budget vs minimum viable cost, Days vs destination requirements, Pace sustainability
 */
function tripViabilityEngine(state) {
  const govData = window.GOVERNORATE_DATA[state.destination];
  if (!govData) {
    return { score: 0, verdict: "Invalid destination", issues: ["Invalid destination selected"] };
  }

  // Calculate estimated minimum cost based on style and pace
  const styleMultiplier = state.style === 'budget' ? 0.7 : state.style === 'comfortable' ? 1.5 : 1.0;
  const paceMultiplier = state.pace === 'relaxed' ? 0.8 : state.pace === 'intensive' ? 1.3 : 1.0;
  
  const dailyCostEstimate = (
    govData.avgHotelPrice +           // Accommodation per night
    (govData.avgMealPrice * 3) +      // Three meals per day
    govData.avgTransport +             // Transport per day
    govData.avgAttraction              // Attraction costs per day
  ) * styleMultiplier * paceMultiplier;

  const estimatedTotalCost = dailyCostEstimate * state.days * state.travelers;
  
  // Calculate budget adequacy
  const budgetRatio = state.budget / estimatedTotalCost;
  const budgetScore = Math.min(100, Math.max(0, budgetRatio * 100));
  
  // Check if days are appropriate for destination
  let dayIssue = '';
  if (state.days < govData.minRecommendedDays) {
    dayIssue = `Only ${state.days} days recommended for ${govData.name.en}`;
  } else if (state.days > govData.maxRecommendedDays) {
    dayIssue = `${state.days} days might be too long for ${govData.name.en}`;
  }
  
  // Check pace appropriateness
  let paceIssue = '';
  if (state.pace === 'intensive' && state.days < 3) {
    paceIssue = 'Intensive pace with few days may be exhausting';
  } else if (state.pace === 'relaxed' && state.days > 14) {
    paceIssue = 'Relaxed pace for many days might become monotonous';
  }
  
  // Overall viability score
  let score = budgetScore;
  if (dayIssue) score -= 15;
  if (paceIssue) score -= 10;
  
  score = Math.max(0, Math.min(100, score));
  
  let verdict;
  if (score >= 80) verdict = "Highly viable plan";
  else if (score >= 60) verdict = "Moderately viable plan";
  else if (score >= 40) verdict = "Challenging plan";
  else verdict = "Potentially unviable plan";
  
  const issues = [];
  if (budgetRatio < 0.8) issues.push("Budget significantly below estimated needs");
  else if (budgetRatio < 1.0) issues.push("Budget slightly below estimated needs");
  if (dayIssue) issues.push(dayIssue);
  if (paceIssue) issues.push(paceIssue);

  return {
    score: Math.round(score),
    verdict,
    issues
  };
}

/**
 * Quality Scoring Engine
 * Purpose: How good is this plan?
 * Evaluates: Budget efficiency, Pace balance, Experience depth, Value for money
 */
function qualityScoringEngine(state) {
  const govData = window.GOVERNORATE_DATA[state.destination];
  if (!govData) {
    return { score: 0, grade: "F", breakdown: {} };
  }

  // Budget efficiency: How well does the budget match the destination?
  const dailyBudgetPerPerson = state.budget / (state.days * state.travelers);
  const avgDailyCost = (
    govData.avgHotelPrice +
    (govData.avgMealPrice * 3) +
    govData.avgTransport +
    govData.avgAttraction
  );
  
  const budgetEfficiency = Math.min(100, (dailyBudgetPerPerson / avgDailyCost) * 100);
  
  // Pace balance: How well does the pace match the duration?
  let paceBalance;
  if (state.days <= 2 && state.pace === 'intensive') paceBalance = 70;
  else if (state.days <= 2 && state.pace === 'balanced') paceBalance = 85;
  else if (state.days <= 2 && state.pace === 'relaxed') paceBalance = 60;
  else if (state.days <= 7 && state.pace === 'intensive') paceBalance = 80;
  else if (state.days <= 7 && state.pace === 'balanced') paceBalance = 95;
  else if (state.days <= 7 && state.pace === 'relaxed') paceBalance = 80;
  else if (state.days > 7 && state.pace === 'intensive') paceBalance = 60;
  else if (state.days > 7 && state.pace === 'balanced') paceBalance = 90;
  else if (state.days > 7 && state.pace === 'relaxed') paceBalance = 95;
  
  // Experience depth: How many attractions can be visited?
  const attractionsPerDay = Math.min(
    govData.mainAttractions.length / state.days,
    state.pace === 'intensive' ? 3 : state.pace === 'balanced' ? 2 : 1.2
  );
  const experienceDepth = Math.min(100, (attractionsPerDay / 2) * 100);
  
  // Value for money: How much experience per dollar spent?
  const valueForMoney = (experienceDepth * avgDailyCost) / dailyBudgetPerPerson;
  
  // Calculate overall score
  const totalScore = (budgetEfficiency * 0.3) + (paceBalance * 0.25) + (experienceDepth * 0.25) + (valueForMoney * 0.2);
  const score = Math.round(Math.max(0, Math.min(100, totalScore)));
  
  // Determine grade
  let grade;
  if (score >= 90) grade = "A+";
  else if (score >= 80) grade = "A";
  else if (score >= 70) grade = "B+";
  else if (score >= 60) grade = "B";
  else if (score >= 50) grade = "C+";
  else if (score >= 40) grade = "C";
  else if (score >= 30) grade = "D+";
  else if (score >= 20) grade = "D";
  else grade = "F";

  return {
    score,
    grade,
    breakdown: {
      budgetEfficiency: Math.round(budgetEfficiency),
      paceBalance: Math.round(paceBalance),
      experienceDepth: Math.round(experienceDepth),
      valueForMoney: Math.round(valueForMoney)
    }
  };
}

/**
 * Risk & Constraint Engine
 * Purpose: Set expectations honestly.
 * Detects: Financial risks, Time risks, Experience limitations
 */
function riskConstraintEngine(state) {
  const govData = window.GOVERNORATE_DATA[state.destination];
  if (!govData) {
    return { risks: [], constraints: [] };
  }

  const risks = [];
  const constraints = [];
  
  // Financial risks
  const dailyBudgetPerPerson = state.budget / (state.days * state.travelers);
  const avgDailyCost = (
    govData.avgHotelPrice +
    (govData.avgMealPrice * 3) +
    govData.avgTransport +
    govData.avgAttraction
  );
  
  if (dailyBudgetPerPerson < avgDailyCost * 0.8) {
    risks.push("High financial risk - budget significantly below typical costs");
  } else if (dailyBudgetPerPerson < avgDailyCost) {
    risks.push("Moderate financial risk - budget close to typical costs");
  }
  
  // Time risks
  if (state.days < govData.minRecommendedDays) {
    risks.push(`Time risk - ${state.days} days insufficient for ${govData.name.en}`);
  }
  
  if (state.pace === 'intensive' && state.days > 7) {
    risks.push("Fatigue risk - intensive pace over many days may cause exhaustion");
  }
  
  // Safety risks
  if (govData.safetyLevel < 3) {
    risks.push(`Safety consideration - ${govData.name.en} has moderate safety concerns`);
  }
  
  // Experience constraints
  if (state.style === 'budget' && state.travelers === 1) {
    constraints.push("Solo travel in budget mode may limit social experiences");
  }
  
  if (state.travelers > 6) {
    constraints.push("Large group size may limit flexibility and increase coordination challenges");
  }
  
  // Seasonal constraints
  const currentMonth = new Date().toLocaleString('default', { month: 'short' });
  if (govData.peakSeason.includes(currentMonth)) {
    constraints.push("Peak season may mean higher prices and crowds");
  } else if (govData.offSeason.includes(currentMonth)) {
    constraints.push("Off-season may mean limited services and attractions");
  }
  
  // Attraction limitations
  const attractionsPerDay = Math.min(
    govData.mainAttractions.length / state.days,
    state.pace === 'intensive' ? 3 : state.pace === 'balanced' ? 2 : 1.2
  );
  
  if (attractionsPerDay < 1) {
    constraints.push(`Time constraint - insufficient days to visit all main attractions in ${govData.name.en}`);
  }

  return {
    risks,
    constraints
  };
}

/**
 * Unified Intelligence Object
 * Merges all engines into one comprehensive analysis
 */
function computePlanIntelligence(state) {
  const viability = tripViabilityEngine(state);
  const quality = qualityScoringEngine(state);
  const { risks, constraints } = riskConstraintEngine(state);
  
  // Generate final verdict
  let finalVerdict;
  if (viability.score >= 80 && quality.score >= 80) {
    finalVerdict = "Excellent plan! This itinerary offers great value and is highly viable.";
  } else if (viability.score >= 60 && quality.score >= 60) {
    finalVerdict = "Good plan overall. With minor adjustments, this could be an excellent trip.";
  } else if (viability.score >= 40 && quality.score >= 40) {
    finalVerdict = "Plan has potential but requires attention to the highlighted issues.";
  } else {
    finalVerdict = "This plan needs significant adjustments to ensure a satisfying experience.";
  }
  
  // Generate next actions
  const nextActions = [];
  if (viability.issues.length > 0) {
    nextActions.push("Review and adjust plan parameters based on viability issues");
  }
  
  if (risks.length > 0) {
    nextActions.push("Consider risk mitigation strategies");
  }
  
  if (quality.score < 70) {
    nextActions.push("Explore options to improve quality score");
  }
  
  if (nextActions.length === 0) {
    nextActions.push("Proceed with plan - all systems optimal");
  }

  const planIntelligence = {
    viability,
    quality,
    risks,
    constraints,
    finalVerdict,
    nextActions
  };

  return planIntelligence;
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    tripViabilityEngine,
    qualityScoringEngine,
    riskConstraintEngine,
    computePlanIntelligence
  };
}