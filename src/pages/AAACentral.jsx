import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { Users, UserPlus } from 'lucide-react';

const AAADashboard = () => (
  <div className="grid md:grid-cols-2 gap-8">
    <div className="bg-white dark:bg-[#151515] p-8 rounded-3xl border border-gray-200 dark:border-[#2a2a2a] hover:border-riverton-purple/50 transition-colors shadow-sm hover:shadow-md group">
      <UserPlus className="w-12 h-12 text-riverton-purple mb-6 group-hover:scale-110 transition-transform" />
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Free Agents</h2>
      <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
        Looking for a team in the drafted AAA Division? Register as a free agent so coaches can find and recruit you for the upcoming season.
      </p>
      <Link to="/aaacentral/free-agents" className="inline-block px-6 py-2 bg-gray-100 dark:bg-white/10 text-gray-900 dark:text-white rounded-full font-bold hover:bg-gray-200 dark:hover:bg-white/20 transition-colors">
        View Free Agent Board
      </Link>
    </div>

    <div className="bg-white dark:bg-[#151515] p-8 rounded-3xl border border-gray-200 dark:border-[#2a2a2a] hover:border-riverton-purple/50 transition-colors shadow-sm hover:shadow-md group">
      <Users className="w-12 h-12 text-riverton-purple mb-6 group-hover:scale-110 transition-transform" />
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Team Tryouts</h2>
      <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
        Coaches, post your open tryouts here. Players, browse the listing of AAA teams currently holding open tryouts to fill their rosters.
      </p>
      <Link to="/aaacentral/tryouts" className="inline-block px-6 py-2 bg-gray-100 dark:bg-white/10 text-gray-900 dark:text-white rounded-full font-bold hover:bg-gray-200 dark:hover:bg-white/20 transition-colors">
        View Tryout Listings
      </Link>
    </div>
  </div>
);

// ---------------------------------------------------------------------------
// DRAFT CONTENT. Items marked GUESS need confirmation from the AAA Commissioner.
// ---------------------------------------------------------------------------

const AAA_CONTACT = { name: "Zach Bawden", role: "AAA Commissioner", email: "zach.bawden@rivertonbaseball.org" };

// GUESS: no sign-up form exists yet. Paste a Google Form (or similar) link here; while empty, the page falls back to email.
const FREE_AGENT_FORM_URL = "";
const TRYOUT_FORM_URL = "";

// Add tryout listings here as coaches submit them. Empty array shows the "no listings yet" message.
// { team: "Riverton Thunder", age: "10U", level: "Silver", date: "Sat, Feb 21", time: "10:00 AM", location: "Riverton City Park Field 3", spots: 2, coach: "Jane Doe", contact: "jane@example.com", notes: "Looking for pitchers/catchers" }
const tryoutListings = [];

const cardClass = "bg-white dark:bg-[#151515] p-8 rounded-2xl border border-gray-200 dark:border-[#2a2a2a] shadow-sm";
const h2Class = "text-2xl font-bold text-gray-900 dark:text-white mb-4";
const h3Class = "text-lg font-bold text-gray-900 dark:text-white mb-3";
const textClass = "text-gray-600 dark:text-riverton-silver leading-relaxed";
const buttonClass = "inline-block px-6 py-3 rounded-full bg-riverton-purple text-white font-semibold hover:bg-purple-700 transition-colors shadow-lg";

const BackLink = () => (
  <div className="text-center">
    <Link to="/aaacentral" className="text-riverton-purple hover:underline font-medium">← Back to AAA Central</Link>
  </div>
);

const SignupButton = ({ url, label, subject }) => (
  url ? (
    <a href={url} target="_blank" rel="noopener noreferrer" className={buttonClass}>{label}</a>
  ) : (
    <a href={`mailto:${AAA_CONTACT.email}?subject=${encodeURIComponent(subject)}`} className={buttonClass}>{label}</a>
  )
);

const Bullets = ({ items }) => (
  <ul className="space-y-2">
    {items.map((item, i) => (
      <li key={i} className={`flex gap-2 ${textClass}`}>
        <span className="text-riverton-purple font-bold">•</span>
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

const ContactNote = () => (
  <p className={`text-sm ${textClass}`}>
    Questions? Contact {AAA_CONTACT.name}, {AAA_CONTACT.role}, at{' '}
    <a href={`mailto:${AAA_CONTACT.email}`} className="text-riverton-purple hover:underline">{AAA_CONTACT.email}</a>.
  </p>
);

const FreeAgents = () => (
  <div className="space-y-8">
    <div className={cardClass}>
      <h2 className={h2Class}>Free Agent Registration</h2>
      <p className={`${textClass} mb-4`}>
        Want to play AAA but don't have a team? Sign up as a free agent. We share the free agent list with AAA coaches in your
        age group, and coaches who have open roster spots will reach out to you directly to invite you to a practice or tryout.
      </p>
      {/* GUESS: timing based on the "check back in February" message and the Feb 15 / Mar 1 AAA refund dates. */}
      <p className={`${textClass} mb-6`}>
        Free agent sign-ups open in <strong className="text-gray-900 dark:text-white">February</strong> each year and stay open
        through the spring season.
      </p>
      <SignupButton url={FREE_AGENT_FORM_URL} label="Sign Up as a Free Agent" subject="AAA Free Agent Sign-Up" />
    </div>

    <div className="grid md:grid-cols-2 gap-8">
      <div className={cardClass}>
        <h3 className={h3Class}>Who can sign up</h3>
        <Bullets items={[
          "Players ages 8U through 14U looking to join an AAA Intact team.",
          "Players must not be rostered on another Riverton Baseball team or another league's team for the spring season.",
          "AAA teams must have at least 66% of their roster living within Riverton Baseball boundaries. Players who live outside the boundaries may still sign up, but teams have limited spots for them.",
        ]} />
      </div>
      <div className={cardClass}>
        <h3 className={h3Class}>What to include</h3>
        <Bullets items={[
          "Player's name and age group for the upcoming season",
          "Primary and secondary positions",
          "Whether the player pitches and/or catches",
          "Baseball experience (recreation, AAA, travel, etc.)",
          "Parent or guardian name, phone, and email",
          "Whether the player lives within Riverton Baseball boundaries",
        ]} />
      </div>
    </div>

    <div className={cardClass}>
      <h3 className={h3Class}>How it works</h3>
      <ol className={`list-decimal pl-5 space-y-2 ${textClass}`}>
        <li>Submit the free agent sign-up with the details above.</li>
        <li>The AAA Commissioner shares the list with AAA coaches in your age group.</li>
        <li>A coach with an open spot contacts you to invite the player to a practice or tryout.</li>
        <li>If the player joins a team, the team's coach adds them to the roster and the player completes registration.</li>
        <li>Let us know once the player finds a team, so we can take them off the list.</li>
      </ol>
      {/* GUESS: privacy approach. Listing kids publicly is a choice for the board. */}
      <p className={`text-sm italic mt-4 ${textClass}`}>
        To protect player privacy, free agent information is shared only with AAA coaches and is not posted publicly on this site.
        Signing up does not guarantee a spot on a team.
      </p>
    </div>

    <ContactNote />
    <BackLink />
  </div>
);

const TryoutCard = ({ t }) => (
  <div className="bg-white dark:bg-[#151515] p-6 rounded-2xl border border-gray-200 dark:border-[#2a2a2a] shadow-sm">
    <div className="flex items-center justify-between mb-3">
      <h3 className="text-lg font-bold text-gray-900 dark:text-white">{t.team}</h3>
      <span className="px-3 py-1 rounded-full bg-riverton-purple/10 text-riverton-purple text-sm font-bold">{t.age} {t.level}</span>
    </div>
    <div className={`text-sm space-y-1 ${textClass}`}>
      <p><strong className="text-gray-900 dark:text-white">When:</strong> {t.date}, {t.time}</p>
      <p><strong className="text-gray-900 dark:text-white">Where:</strong> {t.location}</p>
      <p><strong className="text-gray-900 dark:text-white">Open spots:</strong> {t.spots}</p>
      <p><strong className="text-gray-900 dark:text-white">Coach:</strong> {t.coach} · <a href={`mailto:${t.contact}`} className="text-riverton-purple hover:underline">{t.contact}</a></p>
      {t.notes && <p className="italic">{t.notes}</p>}
    </div>
  </div>
);

const Tryouts = () => (
  <div className="space-y-8">
    <div className={cardClass}>
      <h2 className={h2Class}>Open Team Tryouts</h2>
      <p className={textClass}>
        AAA Intact teams with open roster spots post their tryouts here. Teams compete in Silver or Gold divisions against
        other Wasatch Baseball leagues. Find a team in your age group and contact the coach before attending.
      </p>
    </div>

    <div>
      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Current Listings</h3>
      {tryoutListings.length > 0 ? (
        <div className="grid md:grid-cols-2 gap-6">
          {tryoutListings.map((t, i) => <TryoutCard key={i} t={t} />)}
        </div>
      ) : (
        <div className={`${cardClass} text-center`}>
          <p className={textClass}>
            No teams are holding open tryouts right now. Listings usually appear in February. Check back soon, or{' '}
            <Link to="/aaacentral/free-agents" className="text-riverton-purple hover:underline font-medium">sign up as a free agent</Link>{' '}
            so coaches can find you.
          </p>
        </div>
      )}
    </div>

    <div className="grid md:grid-cols-2 gap-8">
      <div className={cardClass}>
        <h3 className={h3Class}>Players: before you go</h3>
        <Bullets items={[
          "Email the coach ahead of time to let them know you're coming.",
          "Bring a glove, bat, helmet, cleats, and water. Catchers should bring their gear.",
          "Check that your bat is legal for AAA (see the bat rules on the Rules page).",
          "Arrive 15 minutes early to check in and warm up.",
        ]} />
      </div>
      <div className={cardClass}>
        <h3 className={h3Class}>Coaches: post your tryout</h3>
        <p className={`${textClass} mb-4`}>Send the AAA Commissioner your:</p>
        <Bullets items={[
          "Team name, age group, and division (Silver or Gold)",
          "Tryout date, time, and location",
          "Number of open spots and positions needed",
          "Coach name and contact email",
        ]} />
        <div className="mt-6">
          <SignupButton url={TRYOUT_FORM_URL} label="Submit a Tryout" subject="AAA Tryout Listing" />
        </div>
      </div>
    </div>

    <ContactNote />
    <BackLink />
  </div>
);

export default function AAACentral() {
  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-4">AAA Central</h1>
        <p className="text-gray-600 dark:text-riverton-silver text-lg">The dedicated hub for the competitive AAA Drafted Division.</p>
      </div>

      <Routes>
        <Route path="/" element={<AAADashboard />} />
        <Route path="/free-agents" element={<FreeAgents />} />
        <Route path="/tryouts" element={<Tryouts />} />
      </Routes>
    </div>
  )
}
