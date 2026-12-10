// ============================================================
// DIVISIONS: the league's divisions, in order. Edit names here and the
// Divisions page, Rules page and registration division finder all update.
//
// - minAge / maxAge: league age (age on April 30 of the season year).
// - gcWidgetId / gcOrgId: GameChanger IDs for the schedule and standings
//   buttons on the Divisions page (only shown when SHOW_GAMECHANGER is on
//   in src/pages/Divisions.jsx).
// ============================================================

export const DIVISIONS = [
  { key: "teeBall3", name: "Tee Ball 3", minAge: 3, maxAge: 3 },
  { key: "teeBall4", name: "Tee Ball 4", minAge: 4, maxAge: 4 },
  { key: "coachPitch5", name: "Coach Pitch 5", minAge: 5, maxAge: 5 },
  { key: "rookie6", name: "Rookie 6", minAge: 6, maxAge: 6 },
  {
    key: "peeWee", name: "PeeWee (7-8)", minAge: 7, maxAge: 8,
    gcWidgetId: "bfe3285b-08bc-4f64-a936-d637cdc5e892", gcOrgId: "Ad80gLupCQe8",
  },
  {
    key: "minor", name: "Minor (9-10)", minAge: 9, maxAge: 10,
    gcWidgetId: "57b4a099-1d93-4d76-80c4-2487b6a4437f", gcOrgId: "GsSt0MLHnNXZ",
  },
  {
    key: "major", name: "Major (11-12)", minAge: 11, maxAge: 12,
    gcWidgetId: "38a93d18-1997-4494-ba70-7c87a26d2f7d", gcOrgId: "WapNRfmI1lX0",
  },
  { key: "u13", name: "13U", minAge: 13, maxAge: 13 },
  { key: "u14u15", name: "14u/15u", minAge: 14, maxAge: 15 },
  { key: "u16u18", name: "16u/18u", minAge: 16, maxAge: 18 },
];

export const divisionName = (key) => DIVISIONS.find((d) => d.key === key).name;

export const divisionForAge = (age) => DIVISIONS.find((d) => age >= d.minAge && age <= d.maxAge);
