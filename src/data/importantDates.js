// ============================================================
// IMPORTANT DATES: edit this one file and the whole site updates.
//
// - SEASON is the season year shown in headings across the site.
// - For any date you don't know yet, use "TBA".
// - showOnHome: true lists the date in the Home page's "Special Dates"
//   panel, in the order it appears below.
// ============================================================

export const SEASON = "2027";

export const dates = {
  openRegistration: {
    title: "Open Registration",
    date: "1/1/2027",
    desc: "For Spring Season (Rec League)",
    showOnHome: true,
    // Paste the TeamSnap spring registration form link here. Until then the
    // Registration page shows "Registration opens <date>" instead of a button.
    link: "",
  },
  tryouts: {
    title: "Tryouts",
    date: "2/27/2027 or 3/06/2027",
    desc: "Weather depending",
    showOnHome: true,
  },
  umpireTraining1: {
    title: "Spring Training / Umpire Training #1",
    date: "TBA",
    showOnHome: false,
  },
  umpireTraining2: {
    title: "Spring Training / Umpire Training #2",
    date: "TBA",
    showOnHome: false,
  },
  fallBallRegistrationCity: {
    title: "Fall Ball Registration (Riverton City)",
    date: "TBA",
    desc: "Ages 3–8 (8-year-olds can choose either program)",
    showOnHome: true,
  },
  openingWeek: {
    title: "Opening Week",
    date: "TBA",
    desc: "Opening Week of Games",
    showOnHome: true,
  },
  openingDay: {
    title: "Opening Day",
    date: "TBA",
    desc: "Official Opening Day Ceremonies",
    showOnHome: true,
  },
  pictureDay: {
    title: "Picture Day",
    date: "TBA",
    desc: "Riverton Baseball Team and Individual picture day",
    showOnHome: true,
  },
  endOfSeasonTournament: {
    title: "Riverton End of Season Tournament",
    date: "TBA",
    desc: "Divisions: Rookie 6, PeeWee, Minors, Majors (dates may change)",
    showOnHome: true,
  },
  fallBallRegistrationRiverton: {
    title: "Fall Ball Registration (Riverton Baseball)",
    date: "TBA",
    desc: "Ages 8 and up (8-year-olds can choose either program)",
    showOnHome: true,
  },
  aaaEndOfSeasonTournament: {
    title: "AAA End of Season Tournament",
    date: "TBA",
    desc: "Double Elimination (dates may change)",
    showOnHome: true,
  },
  walkOffTournament: {
    title: "Walk Off Tournament",
    date: "TBA",
    desc: "Top recreation teams play other leagues (dates may change)",
    showOnHome: true,
  },
  allStarTournament: {
    title: "All Star Tournament",
    date: "TBA",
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

export const isTBA = (key) => !dates[key].date || dates[key].date.trim().toUpperCase() === "TBA";

export const homeDates = Object.values(dates).filter((d) => d.showOnHome);

// "Games will begin ___ and run through the end of June."
export const gamesBeginText = () =>
  isTBA("openingWeek") ? "in early April (exact date TBA)" : `the week of ${dates.openingWeek.date}`;
