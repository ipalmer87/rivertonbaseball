import { useState } from 'react';
import { divisionForAge } from '../data/divisions';
import { AlertCircle, CalendarClock, Users, CheckCircle2, Calculator, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SEASON, dates, isTBA, gamesBeginText } from '../data/importantDates';

// Registration for next spring opens over the summer, so July onward targets next year's season
const today = new Date();
const SEASON_YEAR = today.getMonth() >= 6 ? today.getFullYear() + 1 : today.getFullYear();

const registrationOpens = isTBA('openRegistration') ? 'a date TBA' : dates.openRegistration.date;
const registrationLink = dates.openRegistration.link;
const tryoutsText = isTBA('tryouts') ? 'dates TBA' : dates.tryouts.date;

export default function Registration() {
  const [birthDate, setBirthDate] = useState('');

  const calculateDivision = (dateString) => {
    if (!dateString) return null;
    
    const [year, month, day] = dateString.split('-').map(Number);
    // League age depends on the player's age on April 30th of the season year
    // If born in May or later, they haven't had their birthday by cutoff date
    const baseballAge = SEASON_YEAR - year - (month >= 5 ? 1 : 0);

    const division = divisionForAge(baseballAge);
    if (division) {
      const ageGroup = division.minAge === division.maxAge ? `${division.minAge}` : `${division.minAge}-${division.maxAge}`;
      return { name: division.name, ageGroup };
    }

    return { name: "Not Eligible", error: "Player age is outside of standard divisions (3-18)" };
  };

  const divisionResult = calculateDivision(birthDate);

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="text-center mb-10 flex flex-col items-center">
        <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-4">Player Registration</h1>
        <p className="text-gray-600 dark:text-riverton-silver text-lg">Join Riverton Baseball for the upcoming {SEASON_YEAR} season!</p>
      </div>

      {/* Spring Registration */}
      <div className="bg-white dark:bg-[#151515] border border-gray-200 dark:border-[#2a2a2a] rounded-3xl p-8 flex flex-col md:flex-row items-center gap-8 shadow-xl transition-all duration-300 group hover:border-riverton-purple/30">
        <div className="bg-riverton-purple/10 dark:bg-riverton-purple/20 p-5 rounded-2xl shrink-0 group-hover:scale-105 transition-transform duration-500">
          <Users className="w-10 h-10 text-riverton-purple" />
        </div>
        <div className="flex-1 space-y-4 text-center md:text-left">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white uppercase tracking-tight">Spring {SEASON} Registration</h3>
          <p className="text-gray-700 dark:text-riverton-silver leading-relaxed">
            Registration for the Spring {SEASON} recreation season opens on <span className="text-riverton-purple font-bold">{registrationOpens}</span>. Riverton Baseball has divisions for players ages 3 to 18, from Tee Ball through 16u/18u. Not sure which division your player belongs in? Use the division finder below.
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Fees are $125 for Tee Ball 3 through Rookie 6, $200 for PeeWee through Major, and $215 for 13U and older. A $10 late fee applies after registration closes. PeeWee and older divisions hold tryouts ({tryoutsText}), and teams are formed through a coaches' draft.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start">
            {registrationLink ? (
              <a
                href={registrationLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-riverton-purple text-white px-8 py-3 rounded-full font-bold hover:bg-purple-700 transition-all shadow-lg shadow-purple-500/20"
              >
                Register Now
                <ExternalLink className="w-5 h-5" />
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 bg-gray-100 dark:bg-[#222] text-gray-700 dark:text-gray-200 px-8 py-3 rounded-full font-bold">
                <CalendarClock className="w-5 h-5 text-riverton-purple" />
                Registration opens {registrationOpens}
              </span>
            )}
            <Link to="/faq?open=fees,refunds" className="text-sm font-semibold text-riverton-purple hover:underline">
              Fees and refund policy
            </Link>
          </div>
        </div>
      </div>

      {/* Season Info Timeline */}
      <div className="grid md:grid-cols-3 gap-6 mt-12">
        <div className="bg-white dark:bg-[#151515] p-6 rounded-2xl border border-gray-200 dark:border-[#2a2a2a] shadow-sm hover:shadow-md transition-shadow">
          <CalendarClock className="w-8 h-8 text-riverton-purple mb-4" />
          <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Schedule Release</h4>
          <p className="text-gray-600 dark:text-riverton-silver text-sm">Season Schedule and Games will be available Mid-March.</p>
        </div>
        
        <div className="bg-white dark:bg-[#151515] p-6 rounded-2xl border border-gray-200 dark:border-[#2a2a2a] shadow-sm hover:shadow-md transition-shadow">
          <CheckCircle2 className="w-8 h-8 text-riverton-purple mb-4" />
          <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Opening Day</h4>
          <p className="text-gray-600 dark:text-riverton-silver text-sm">Games will begin {gamesBeginText()} and run through the end of June.</p>
        </div>

        <div className="bg-white dark:bg-[#151515] p-6 rounded-2xl border border-gray-200 dark:border-[#2a2a2a] shadow-sm hover:shadow-md transition-shadow">
          <Users className="w-8 h-8 text-riverton-purple mb-4" />
          <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Commitment</h4>
          <p className="text-gray-600 dark:text-riverton-silver text-sm">Plan on approximately 2 games per week scheduled by the league. Practices are organized by individual teams.</p>
        </div>
      </div>

      {/* Division Calculator Tool */}
      <div className="mt-12 bg-gradient-to-br from-gray-50 to-white dark:from-[#1a1a1a] dark:to-[#111] rounded-3xl p-8 border border-gray-200 dark:border-[#2a2a2a] shadow-lg transition-colors duration-300">
        <div className="flex items-center gap-3 mb-6">
          <Calculator className="w-8 h-8 text-riverton-purple" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Which Division Should I Register For?</h2>
        </div>
        
        <div className="space-y-6">
          <p className="text-gray-600 dark:text-riverton-silver">
            Riverton Baseball uses a date cutoff of April 30th to determine your player's league age. Select your child's birthday below to see their recommended division for the Spring {SEASON_YEAR} season.
          </p>

          <div className="max-w-sm">
            <label htmlFor="birthdate" className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-2">
              Player's Birthdate
            </label>
            <input
              type="date"
              id="birthdate"
              value={birthDate}
              onChange={(e) => setBirthDate(e.target.value)}
              className="w-full bg-white dark:bg-[#222] border border-gray-300 dark:border-[#333] text-gray-900 dark:text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-riverton-purple/50 focus:border-riverton-purple transition-all"
            />
          </div>

          <div className="h-px bg-gray-200 dark:bg-[#333] my-6"></div>

          {/* Result Display */}
          <div className="min-h-[100px] flex items-center">
            {!birthDate ? (
              <p className="text-gray-500 italic">Enter a birthdate above to calculate your division.</p>
            ) : divisionResult?.error ? (
              <div className="text-red-400 bg-red-400/10 px-4 py-3 rounded-xl border border-red-400/20 w-full">
                {divisionResult.error}
              </div>
            ) : (
              <div className="w-full animate-in slide-in-from-bottom-2 fade-in duration-300">
                <p className="text-sm text-gray-500 dark:text-riverton-silver uppercase tracking-wider font-bold mb-2">
                  Recommended Division (League Age: {divisionResult.ageGroup})
                </p>
                <div className="flex items-center justify-between bg-white dark:bg-[#222] border-l-4 border-riverton-purple p-6 rounded-xl shadow-lg border border-gray-100 dark:border-[#333] border-l-riverton-purple dark:border-l-riverton-purple">
                  <span className="text-3xl font-extrabold text-gray-900 dark:text-white">{divisionResult.name}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
