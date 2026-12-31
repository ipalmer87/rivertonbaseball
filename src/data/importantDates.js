// ============================================================
// IMPORTANT DATES: edit this one file and the whole site updates.
//
// - SEASON is the season year shown in headings across the site.
// - For any date you don't know yet, use "TBA".
// - Entries are listed in date order; keep them that way.
// - showOnHome: true lists the date in the Home page's "Special Dates"
//   panel, in the order it appears below.
// ============================================================

export const SEASON = "2027";

export const dates = {
  openRegistration: {
    title: "Open Registration",
    date: "1/1/2027 at 10 AM",
    desc: "For Spring Season (Rec League)",
    showOnHome: true,
    // Paste the TeamSnap spring registration form link here. Until then the
    // Registration page shows "Registration opens <date>" instead of a button.
    link: "",
  },
  tryouts: {
    title: "Tryouts",
    date: "TBA",
    desc: "Weather depending",
    showOnHome: true,
  },
  registrationDeadline: {
    title: "Registration Deadline",
    date: "2/28/2027",
    desc: "Last day to register before a late fee is added. Divisions may fill up before this date.",
    showOnHome: true,
  },
  umpireTraining1: {
    title: "Spring Training / Umpire Training #1",
    date: "3/12 – 3/13/2027",
    desc: "Umpire training tournament at Riverton Fields",
    showOnHome: true,
  },
  umpireTraining2: {
    title: "Spring Training / Umpire Training #2",
    date: "3/19 – 3/20/2027",
    desc: "Umpire training tournament at Riverton Fields",
    showOnHome: true,
  },
  fallBallRegistrationCity: {
    title: "Fall Ball Registration (Riverton City)",
    date: "4/1/2027",
    desc: "Ages 3–8 (8-year-olds can choose either program)",
    showOnHome: true,
  },
  openingWeek: {
    title: "Games Begin",
    date: "4/5/2027",
    desc: "First week of regular season games",
    showOnHome: true,
  },
  openingDay: {
    title: "Opening Day Celebration",
    date: "4/10/2027",
    desc: "Official Opening Day Ceremonies",
    showOnHome: true,
  },
  pictureDay: {
    title: "Picture Day",
    date: "4/10/2027",
    desc: "Riverton Baseball Team and Individual picture day",
    showOnHome: true,
  },
  fallBallRegistrationRiverton: {
    title: "Fall Ball Registration (Riverton Baseball)",
    date: "6/1/2027",
    desc: "Ages 8 and up (8-year-olds can choose either program)",
    showOnHome: true,
  },
  endOfSeasonTournament: {
    title: "Riverton Baseball End of Season Tournament",
    date: "June (dates TBA)",
    desc: "Divisions: Rookie 6, PeeWee, Minors, Majors (dates may change)",
    showOnHome: true,
  },
  aaaEndOfSeasonTournament: {
    title: "AAA End of Season Tournament",
    date: "6/8 – 6/18/2027",
    desc: "Double Elimination (dates may change)",
    showOnHome: true,
  },
  walkOffTournament: {
    title: "Wasatch Walkoff",
    date: "6/11 – 6/15/2027",
    desc: "Top recreation teams play other leagues (dates may change)",
    showOnHome: true,
  },
  allStarTournament: {
    title: "All Star Tournament",
    date: "6/22 – 6/27/2027",
    desc: "Top recreation players are selected and play all stars from other leagues (dates may change)",
    showOnHome: true,
  },
  fallBallSeason: {
    title: "Fall Ball Season (Riverton City)",
    date: "TBA",
    desc: "Two evening games per week at the CR Hamilton Sports Complex",
    showOnHome: false,
  },
};

// ---- Helpers used by the pages (no need to edit below) ----

export const isTBA = (key) => ["", "TBA", "TBD"].includes((dates[key].date || "").trim().toUpperCase());

export const homeDates = Object.values(dates).filter((d) => d.showOnHome);

// "Games will begin ___ and run through the end of June."
export const gamesBeginText = () =>
  isTBA("openingWeek") ? "in early April (exact date TBA)" : `on ${dates.openingWeek.date}`;
