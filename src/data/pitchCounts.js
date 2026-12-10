// ============================================================
// PITCH COUNTS: Wasatch Baseball League 2027 limits (WBL rule 4.1).
// Source: https://wasatchbaseball.com/arm-safety
// Used by the Rules page table and the Pitching Rest Calculator.
//
// - max: daily maximum pitches
// - rest: [highest pitch count, rest days] tiers, lowest first
// - division: the Riverton division this age group plays in
// ============================================================

export const PITCH_SOURCE_URL = "https://wasatchbaseball.com/arm-safety";

const LOW = [[20, 0], [35, 1], [50, 2], [65, 3]];   // 8U-14U tiers
const HIGH = [[30, 0], [45, 1], [60, 2], [75, 3]];  // 15U and 18U tiers

export const PITCH_LIMITS = [
  { age: "8U", division: "PeeWee", max: 50, rest: [[20, 0], [35, 1], [50, 2]] },
  { age: "9U", division: "Minor", max: 75, rest: [...LOW, [75, 4]] },
  { age: "10U", division: "Minor", max: 75, rest: [...LOW, [75, 4]] },
  { age: "11U", division: "Major", max: 85, rest: [...LOW, [85, 4]] },
  { age: "12U", division: "Major", max: 85, rest: [...LOW, [85, 4]] },
  { age: "13U", division: "13U", max: 95, rest: [...LOW, [95, 4]] },
  { age: "14U", division: "14u/15u", max: 95, rest: [...LOW, [95, 4]] },
  { age: "15U", division: "14u/15u", max: 95, rest: [...HIGH, [95, 4]] },
  { age: "18U", division: "16u/18u", max: 95, rest: [...HIGH, [95, 4]] },
];

// Rest days required for a pitch count (counts over the max use the top tier)
export const restDaysFor = (limit, pitches) => {
  const tier = limit.rest.find(([upTo]) => pitches <= upTo);
  return tier ? tier[1] : limit.rest[limit.rest.length - 1][1];
};

// "1-20", "21-35", ... for each tier
export const tierRanges = (limit) =>
  limit.rest.map(([upTo, days], i) => ({
    days,
    range: `${i === 0 ? 1 : limit.rest[i - 1][0] + 1}-${upTo}`,
  }));
