import { useState } from 'react';
import { SEASON } from '../data/importantDates';
import { 
  HeartHandshake, 
  Crown, 
  Trophy, 
  Medal, 
  Award, 
  Star,
  Check,
  Copy,
  Mail,
  Tent,
  Ticket,
  Gift,
  UtensilsCrossed,
  Download
} from 'lucide-react';

// Sponsorship contact shown at the bottom of the page.
const CONTACT = {
  name: 'Laurel Penman',
  role: 'Community Partner Manager',
  email: 'laurel.penman@rivertonbaseball.org',
};

const FLYER_URL = '/files/riverton-baseball-2027-sponsorship-flyer.png';

const grandSlam = {
  name: 'Grand Slam',
  price: '$2,500',
  perks: [
    'Logo on league homepage',
    "(4) 4x6' banners displayed at the fields",
    '(4) social media posts',
    '(4) league emails',
  ],
};

const otherTiers = [
  {
    name: 'Home Run',
    price: '$2,000',
    icon: Trophy,
    perks: [
      'Logo on league website in a visible location',
      "(3) 4x6' banners displayed at the fields",
      '(2) social media posts',
      '(2) league emails',
    ],
  },
  {
    name: 'Triple',
    price: '$1,000',
    icon: Medal,
    perks: [
      'Name on league website',
      "(2) 4x6' banners displayed at the fields",
      '(1) social media mention',
    ],
  },
  {
    name: 'Double',
    price: '$500',
    icon: Award,
    perks: [
      'Name on league website',
      "(1) 4x6' banner displayed at the fields",
    ],
  },
  {
    name: 'Single',
    price: '$250',
    icon: Star,
    perks: [
      "Donation goes toward an individual player's registration fee",
      'Name on league website',
    ],
  },
];

const openingDayOptions = [
  {
    icon: Tent,
    title: 'Business Sponsor Tent',
    description: 'Set up a tent at the fields to promote your business, distribute promotional materials, offer samples, and interact with players and families.',
  },
  {
    icon: Ticket,
    title: 'Raffle Prize Donations',
    description: 'Donate gift cards, products, gift baskets, merchandise, or services for our Opening Day raffle.',
  },
  {
    icon: Gift,
    title: 'Player Giveaways',
    description: 'Provide baseball-related items, water bottles, snacks, or fun giveaways for our young athletes.',
  },
  {
    icon: UtensilsCrossed,
    title: 'Food & Refreshments',
    description: 'Help provide food, drinks, or treats for players and families.',
  },
];

export default function Sponsors() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(CONTACT.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-12 animate-in fade-in duration-500 pb-12">
      {/* Our Valued Sponsors */}
      <div className="pt-8 space-y-12">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white uppercase tracking-tight">
            Our Valued Sponsors
          </h2>
          <div className="w-16 h-1 bg-riverton-purple mx-auto rounded-full mt-4"></div>
        </div>

        <div className="space-y-8">
          {[
            {
              name: "South Hills Dental Specialists",
              logo: "/images/south-hills-dental.webp",
              website: "https://www.southhillsdentalspecialists.com/",
              description: "South Hills Dental Specialists are proud to offer the convenience of pediatric dental care and orthodontic care for children, teens, and adults at our conveniently located office in Riverton, Utah."
            },
            {
              name: "Dicks Sporting Goods",
              logo: "/images/dicks-sporting-goods.svg",
              website: "https://www.dickssportinggoods.com/",
              description: "At DICK'S Sporting Goods and the DICK’S Sporting Goods Foundation, we believe Sports Matter because participation in sports makes people better. Sports increase confidence and motivate kids to stay in the classroom and aim for higher education. They help build character and teach life lessons that extend well beyond the playing field. That's why we've made it the mission of our Foundation, Community, and Sports Matter programs to give young athletes opportunities to play. DICK'S Sporting Goods Community Program proudly supports leagues, teams, athletes, and outdoor enthusiasts."
            },
            {
              name: "Utah Marshall's Baseball",
              logo: "/images/mgf-marshalls.webp",
              website: "https://www.mgfmarshalls.com/",
              description: `Riverton Baseball is thrilled to share an exciting partnership between Riverton Baseball and the MGF Marshalls for the upcoming ${SEASON} season. This collaboration opens up amazing opportunities for our community, giving us exceptional access to high-level baseball and fun-filled events.`
            }
          ].map((sponsor, idx) => (
            <div key={idx} className="bg-white dark:bg-[#151515] rounded-3xl border border-gray-200 dark:border-[#2a2a2a] p-8 flex flex-col md:flex-row gap-8 items-center md:items-start group hover:border-riverton-purple/30 transition-all duration-300 shadow-sm">
              <div className="w-48 h-48 shrink-0 flex items-center justify-center bg-gray-50 dark:bg-black/20 rounded-2xl p-6 group-hover:scale-105 transition-transform duration-500">
                <img src={sponsor.logo} alt={sponsor.name} className="max-h-full max-w-full object-contain grayscale group-hover:grayscale-0 transition-all duration-500" />
              </div>
              <div className="flex-1 space-y-4 text-center md:text-left">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white uppercase tracking-wide">{sponsor.name}</h3>
                <p className="text-gray-600 dark:text-riverton-silver leading-relaxed">
                  {sponsor.description}
                </p>
                <div className="pt-2">
                  <a 
                    href={sponsor.website} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-riverton-purple font-bold hover:gap-3 transition-all"
                  >
                    Visit Website
                    <span className="text-xl">→</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="h-px bg-gray-200 dark:bg-[#2a2a2a] max-w-2xl mx-auto"></div>

      {/* Header */}
      <div className="text-center">
        <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white uppercase tracking-tight">
          Become a Community Partner
        </h2>
        <div className="w-16 h-1 bg-riverton-purple mx-auto rounded-full mt-4"></div>
      </div>

      {/* Hero / Intro Section */}
      <div className="bg-riverton-purple text-white p-8 md:p-10 rounded-3xl shadow-2xl relative overflow-hidden transition-all duration-300">
        {/* Subtle background pattern */}
        <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjEiIGZpbGw9IiNmZmYiLz48L3N2Zz4=')]"></div>

        <div className="relative z-10 max-w-3xl mx-auto text-center space-y-6">
          <p className="text-lg leading-relaxed text-purple-50 font-medium">
            Riverton Baseball is excited to begin preparing for our upcoming 2027 season, and we are looking to build relationships with local businesses that want to make a positive impact in our community.
          </p>
          <p className="text-lg leading-relaxed text-purple-50">
            As a nonprofit youth baseball league, our mission is to provide opportunities for children to participate in baseball, develop teamwork and leadership skills, build confidence, and create lasting memories. Support from local businesses helps us continue providing these opportunities to young athletes and families in our community.
          </p>
          <p className="text-2xl font-bold font-serif italic text-white drop-shadow-md">
            We would love to invite your business to become a Riverton Baseball community partner!
          </p>
        </div>
      </div>

      {/* Season Sponsorship Packages */}
      <div className="space-y-8">
        <div className="text-center space-y-3">
          <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white uppercase tracking-tight">
            2027 Season Sponsorship Opportunities
          </h2>
          <div className="w-16 h-1 bg-riverton-purple mx-auto rounded-full"></div>
          <p className="text-gray-600 dark:text-riverton-silver max-w-2xl mx-auto pt-2">
            We offer several sponsorship packages to accommodate different budgets and levels of involvement:
          </p>
        </div>

        {/* Top Tier - Full Width */}
        <div className="bg-gradient-to-br from-white to-gray-50 dark:from-[#1a1a1a] dark:to-[#0f0f0f] border-2 border-riverton-purple/30 dark:border-riverton-purple/50 rounded-3xl p-8 relative overflow-hidden group hover:border-riverton-purple transition-all duration-300 shadow-xl">
          <div className="absolute top-0 right-0 w-32 h-32 bg-riverton-purple/5 dark:bg-riverton-purple/10 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110"></div>

          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative z-10 mb-8 pb-8 border-b border-gray-200 dark:border-[#2a2a2a]">
            <div className="flex items-center gap-4">
              <div className="bg-riverton-purple/10 dark:bg-riverton-purple/20 p-4 rounded-2xl">
                <Crown className="w-10 h-10 text-riverton-purple" />
              </div>
              <div>
                <h3 className="text-3xl md:text-4xl font-black text-gray-900 dark:text-white uppercase tracking-wider">{grandSlam.name}</h3>
                <p className="text-riverton-purple font-bold tracking-widest uppercase text-sm mt-1">Package</p>
              </div>
            </div>
            <div className="bg-gray-900 dark:bg-black text-white px-8 py-3 rounded-full border-r-4 border-riverton-purple text-2xl md:text-3xl font-black shadow-lg">
              {grandSlam.price}
            </div>
          </div>

          <ul className="grid md:grid-cols-2 gap-y-4 gap-x-8 text-gray-600 dark:text-gray-300 font-medium text-lg">
            {grandSlam.perks.map((perk) => (
              <li key={perk} className="flex items-start gap-3">
                <div className="mt-2 w-2 h-2 rounded-full bg-riverton-purple shrink-0"></div>
                <span>{perk}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Other Tiers - two per row */}
        {[otherTiers.slice(0, 2), otherTiers.slice(2, 4)].map((row, rowIdx) => (
          <div key={rowIdx} className="grid md:grid-cols-2 gap-8 relative">
            {/* Decorative baseball stitches separator line (visible on md+) */}
            <div className="hidden md:block absolute left-1/2 top-4 bottom-4 w-px border-l-2 border-dashed border-[#333] -translate-x-1/2"></div>

            {row.map((tier) => {
              const Icon = tier.icon;
              return (
                <div key={tier.name} className="bg-white dark:bg-[#151515] border border-gray-200 dark:border-[#2a2a2a] rounded-3xl p-8 hover:bg-gray-50 dark:hover:bg-[#1a1a1a] transition-all duration-300 relative z-10 shadow-lg">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                    <div className="flex items-center gap-3">
                      <Icon className="w-8 h-8 text-riverton-purple" />
                      <div>
                        <h3 className="text-2xl font-black text-gray-900 dark:text-white uppercase tracking-wide">{tier.name}</h3>
                        <p className="text-gray-500 dark:text-riverton-silver text-xs font-bold uppercase tracking-widest mt-0.5">Package</p>
                      </div>
                    </div>
                    <div className="bg-gray-900 dark:bg-black text-white px-5 py-2 rounded-full border-r-2 border-riverton-purple text-xl font-bold">
                      {tier.price}
                    </div>
                  </div>

                  <ul className="space-y-3 text-gray-600 dark:text-gray-400 font-medium">
                    {tier.perks.map((perk) => (
                      <li key={perk} className="flex items-start gap-3">
                        <div className="mt-2 w-1.5 h-1.5 rounded-full bg-riverton-purple shrink-0"></div>
                        <span className="leading-snug">{perk}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        ))}
      </div>

      {/* Opening Day Sponsorship */}
      <div className="space-y-8">
        <div className="text-center space-y-3">
          <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white uppercase tracking-tight">
            Opening Day Sponsorship Opportunities
          </h2>
          <div className="w-16 h-1 bg-riverton-purple mx-auto rounded-full"></div>
          <p className="text-gray-600 dark:text-riverton-silver max-w-3xl mx-auto pt-2 leading-relaxed">
            In addition to our season sponsorships, we are planning exciting opportunities for local businesses to participate in our 2027 Opening Day celebration! Some ways your business can get involved include:
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          {openingDayOptions.map(({ icon: Icon, title, description }) => (
            <div key={title} className="bg-white dark:bg-[#151515] border border-gray-200 dark:border-[#2a2a2a] rounded-3xl p-6 flex gap-4 items-start hover:border-riverton-purple/30 transition-all duration-300 shadow-sm">
              <div className="bg-riverton-purple/10 dark:bg-riverton-purple/20 p-3 rounded-2xl shrink-0">
                <Icon className="w-6 h-6 text-riverton-purple" />
              </div>
              <div className="space-y-1">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">{title}</h3>
                <p className="text-gray-600 dark:text-riverton-silver leading-relaxed">{description}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-gray-600 dark:text-riverton-silver max-w-3xl mx-auto leading-relaxed">
          We are always open to creative ideas and would love to find a way to showcase your business while giving back to our community.
        </p>
      </div>

      {/* Why Partner */}
      <div className="bg-gradient-to-br from-white to-gray-50 dark:from-[#1a1a1a] dark:to-[#0f0f0f] border-2 border-riverton-purple/30 dark:border-riverton-purple/50 rounded-3xl p-8 md:p-10 text-center shadow-xl">
        <HeartHandshake className="w-12 h-12 text-riverton-purple mx-auto mb-4" />
        <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white uppercase tracking-tight mb-6">
          Why Partner with Riverton Baseball?
        </h2>
        <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed max-w-3xl mx-auto">
          Your sponsorship is more than advertising. It is an investment in local youth, families, and the future of our community. It helps make baseball accessible, creates positive experiences for children, and connects local businesses with hundreds of families throughout the season.
        </p>
      </div>

      {/* Footer / Contact Section */}
      <div className="bg-white dark:bg-[#111] border-2 border-gray-200 dark:border-[#2a2a2a] rounded-3xl p-8 text-center mt-12 relative overflow-hidden shadow-2xl transition-all duration-300">
        <Mail className="w-12 h-12 text-riverton-purple mx-auto mb-4 opacity-50" />
        <h3 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white mb-4">Interested in Sponsoring?</h3>
        <p className="text-gray-600 dark:text-riverton-silver max-w-2xl mx-auto leading-relaxed mb-6">
          We would love the opportunity to connect with you, answer any questions, and discuss how your business might get involved. If you are interested, reach out directly and we would be happy to discuss the opportunities and find the right fit for your business.
        </p>

        <div className="flex flex-col lg:flex-row items-center justify-center gap-4 lg:gap-8 text-gray-600 dark:text-gray-300 font-medium bg-gray-50 dark:bg-[#1a1a1a] py-6 px-4 rounded-2xl mb-8 border border-gray-100 dark:border-transparent">
          <div className="flex flex-col sm:flex-row items-center gap-2">
            <Mail className="w-5 h-5 text-riverton-purple mt-0.5" />
            <span className="text-center sm:text-left">
              <span className="font-semibold text-gray-900 dark:text-white">{CONTACT.name}</span>
              <span className="block text-xs uppercase tracking-widest text-gray-500 dark:text-riverton-silver">{CONTACT.role}</span>
            </span>
            <button
              onClick={handleCopyEmail}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-300 border ${
                copied
                  ? 'bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/30'
                  : 'bg-white dark:bg-riverton-purple/10 text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-riverton-purple/20 border-gray-200 dark:border-riverton-purple/30'
              } shadow-sm`}
            >
              <span className="font-semibold tracking-wide">{CONTACT.email}</span>
              {copied ? <Check className="w-4 h-4 ml-1" /> : <Copy className="w-4 h-4 ml-1 opacity-70" />}
            </button>
          </div>
        </div>

        <p className="text-gray-900 dark:text-white font-semibold max-w-2xl mx-auto leading-relaxed mb-8">
          Thank you for considering supporting Riverton Baseball. We hope to welcome you as one of our community partners for the 2027 season!
        </p>

        <div className="inline-block bg-riverton-purple text-white px-6 py-2 rounded-full font-bold text-sm tracking-widest uppercase shadow-lg">
          Your generous donations are tax deductible
        </div>
      </div>


      {/* Sponsorship Flyer Download */}
      <div className="bg-white dark:bg-[#151515] border border-gray-200 dark:border-[#2a2a2a] rounded-3xl p-8 flex flex-col md:flex-row gap-8 items-center shadow-lg">
        <a href={FLYER_URL} target="_blank" rel="noopener noreferrer" className="shrink-0">
          <img
            src="/images/sponsorship-flyer-2027-preview.webp"
            alt="Riverton Baseball 2027 sponsorship flyer"
            className="w-56 rounded-xl border border-gray-200 dark:border-[#2a2a2a] shadow-md hover:scale-105 transition-transform duration-300"
          />
        </a>
        <div className="flex-1 space-y-4 text-center md:text-left">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white uppercase tracking-wide">2027 Sponsorship Flyer</h3>
          <p className="text-gray-600 dark:text-riverton-silver leading-relaxed">
            Download our 2027 sponsorship flyer to review the packages or share with your business.
          </p>
          <a
            href={FLYER_URL}
            download="Riverton Baseball 2027 Sponsorship Flyer.png"
            className="inline-flex items-center gap-2 bg-riverton-purple text-white px-6 py-3 rounded-xl font-bold shadow-lg hover:opacity-90 transition-opacity"
          >
            <Download className="w-5 h-5" />
            Download Flyer
          </a>
        </div>
      </div>

    </div>
  )
}
