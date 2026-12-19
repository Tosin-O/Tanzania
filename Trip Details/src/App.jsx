import { useState, useEffect } from 'react';

const ITINERARY = [
  {
    day: 'Day 1',
    date: 'Dec 22',
    title: 'Arrival, SIMs, Cash & Jambiani Sunset',
    badge: 'Travel & Chill',
    summary: 'Land at ZNZ, get connected, exchange cash, and settle into Olacoco by Olamanga.',
    checklist: [
      'Buy Zantel or Vodacom SIM at Terminal 3 Arrivals (bring passport; ~$10 for 5–10GB)',
      'Exchange 2009+ USD bills to Tanzanian Shillings (TZS) at Al-bashash Bureau (24h)',
      'Take pre-booked transfer or negotiated taxi (~$35–$50 USD, ~55 mins) to Jambiani',
      'Check in at Olacoco by Olamanga (2:00 PM) & enjoy dinner on the beach',
    ],
    links: [
      { label: 'Map: ZNZ Airport', url: 'https://google.com' },
      { label: 'Map: Olacoco by Olamanga', url: 'https://google.com' },
    ],
  },
  {
    day: 'Day 2',
    date: 'Dec 23',
    title: 'Jambiani Village & Seaweed Farm Walk',
    badge: 'Local Culture',
    summary: 'Walk the sandbars at low tide and meet local women seaweed farmers.',
    checklist: [
      'Check tide chart: walk out onto the flats during low tide with reef shoes',
      'Join a guided village & seaweed farm tour with Culture Tours Jambiani',
      'Learn how harvested seaweed is made into soaps & scrubs, followed by Swahili lunch',
    ],
    links: [
      { label: 'Tour: Culture Tours Jambiani', url: 'https://culturetourssafari.com' },
      { label: 'Book: Seaweed Farm Tour', url: 'https://getyourguide.com' },
      { label: 'Map: Jambiani Beach', url: 'https://google.com' },
    ],
  },
  {
    day: 'Day 3',
    date: 'Dec 24',
    title: 'Kuza Cave Swim & Swahili Cooking Class',
    badge: 'Adventure & Food',
    summary: 'Swim in a sacred 250,000-year-old freshwater sinkhole 5 minutes from your villa.',
    checklist: [
      'Arrive between 11:00 AM – 1:00 PM when sunlight hits the turquoise cave water directly',
      'Spot red colobus monkeys and bushbabies on the jungle trail',
      'Optional: Swahili cooking class ($30) or African drumming lesson ($10) on site',
    ],
    links: [
      { label: 'Official Site: Kuza Cave', url: 'http://kuzacave.com' },
      { label: 'Map: Kuza Cave', url: 'https://google.com' },
    ],
  },
  {
    day: 'Day 4',
    date: 'Dec 25',
    title: 'Christmas Day: Beach & The Cave',
    badge: 'Holiday Relax',
    summary: 'Easy Christmas morning by the Indian Ocean and an afternoon dip at The Cave.',
    checklist: [
      'Morning high-tide swim right in front of Olacoco by Olamanga',
      'Afternoon visit to The Cave Jambiani (~$10 USD cash entry, floats & fresh juice bar)',
      'Christmas seafood & spiced rice feast along Jambiani Beach',
    ],
    links: [
      { label: 'Official Site: The Cave', url: 'http://thecavezanzibar.com' },
      { label: 'Map: The Cave Jambiani', url: 'https://google.com' },
    ],
  },
  {
    day: 'Day 5',
    date: 'Dec 26',
    title: 'Jozani Forest Monkeys & Mangroves',
    badge: 'Wildlife',
    summary: 'See Zanzibar’s rare red colobus monkeys and walk above the coastal mangroves.',
    checklist: [
      '25-min drive inland; wear long pants and bring mosquito repellent & cash (~$12 USD entry)',
      'Walk the forest trail with your mandatory park ranger to see red colobus monkeys',
      'Cross the road to walk the 1 km elevated Pete-Jozani wooden mangrove boardwalk',
    ],
    links: [
      { label: 'Official Site: Jozani Forest', url: 'https://jozaniforest.com' },
      { label: 'Map: Jozani Forest', url: 'https://google.com' },
    ],
  },
  {
    day: 'Day 6',
    date: 'Dec 27',
    title: 'Paje Kitesurfing & Spicy Jerk Lunch',
    badge: 'Beach & Sports',
    summary: 'Short hop north to Paje for kitesurfing watching, cafes, and bold Caribbean-Swahili flavors.',
    checklist: [
      '10-min taxi or tuk-tuk north to Paje Beach',
      'Book an intro kitesurfing lesson or watch hundreds of kites fill the lagoon',
      'Lunch at JAMZIBAR™ in Paje for spicy jerk wings, curried goat, rice & fried plantain',
    ],
    links: [
      { label: 'Map: Paje Beach', url: 'https://google.com' },
      { label: 'Menu: JAMZIBAR Paje', url: 'http://jamzibar.com/' },
    ],
  },
  {
    day: 'Day 7',
    date: 'Dec 28',
    title: 'Salaam Cave Turtles & Mtende Secret Cove',
    badge: 'South Coast',
    summary: 'Feed rescued sea turtles in Kizimkazi and explore dramatic coral cliffs at Mtende.',
    checklist: [
      'Morning swim & feed green sea turtles at Salaam Cave ($15 adult / $7.50 child)',
      'Drive to Mtende Beach (~2,000 TZS cash entry); arrange driver pickup time (no cell signal at cove)',
      'Lunch at cliffside Usumba Rock or Star Fish Restaurant overlooking the bay',
    ],
    links: [
      { label: 'Book: Salaam Cave', url: 'http://salaamtours.com' },
      { label: 'Map: Salaam Cave', url: 'https://google.com' },
      { label: 'Map: Mtende Beach', url: 'https://google.com' },
    ],
  },
  {
    day: 'Day 8',
    date: 'Dec 29',
    title: 'Stone Town History & Spice Farm',
    badge: 'Full-Day Tour',
    summary: 'Explore UNESCO-listed Stone Town alleys and taste fresh spices on a plantation.',
    checklist: [
      'Guided walking tour: Old Slave Market, House of Wonders, Forodhani & Freddie Mercury House',
      'Tour a tropical spice farm: taste fresh cloves, cinnamon, vanilla & seasonal fruits',
      'Top up on Tanzanian Shillings at Stone Town ATMs if needed',
    ],
    links: [
      { label: 'Book: Stone Town & Spice Tour', url: 'https://getyourguide.com' },
      { label: 'Map: Stone Town', url: 'https://google.com' },
    ],
  },
  {
    day: 'Day 9',
    date: 'Dec 30',
    title: 'Safari Blue Dhow Sailing & Sandbank',
    badge: 'Ocean Excursion',
    summary: 'Full-day traditional wooden dhow boat trip with snorkeling and seafood BBQ.',
    checklist: [
      'Early transfer (~75 mins) to Fumba to board your traditional dhow sailboat',
      'Snorkel coral reefs in Menai Bay and relax on a disappearing white sandbank',
      'Enjoy a grilled lobster, fish, calamari & tropical fruit feast on Kwale Island',
    ],
    links: [
      { label: 'Tours: Salaam Tours Zanzibar', url: 'http://salaamtours.com' },
      { label: 'Map: Fumba Departure', url: 'https://google.com' },
    ],
  },
  {
    day: 'Day 10',
    date: 'Dec 31',
    title: 'Naija Lunch by The Rock & New Year’s Eve',
    badge: 'NYE Finale',
    summary: 'Enjoy Nigerian food overlooking The Rock Restaurant in Pingwe, then celebrate NYE in Jambiani.',
    checklist: [
      '20-min drive north to Pingwe for Nigerian classics & ocean views at Naija Flavors by Chef Ofonime',
      'Photo stop at iconic The Rock Restaurant & sunset drinks at Kae Funk',
      'Return to Jambiani for New Year’s Eve beach bonfires, music & midnight fireworks',
    ],
    links: [
      { label: 'Map: Naija Flavors (Pingwe)', url: 'https://google.com' },
      { label: 'Map: The Rock Restaurant', url: 'https://google.com' },
    ],
  },
  {
    day: 'Day 11',
    date: 'Jan 1',
    title: 'New Year’s Morning & Flight Home',
    badge: 'Departure',
    summary: 'Final dip in Jambiani before heading back to ZNZ Airport.',
    checklist: [
      'Pack bags—double check ZERO single-use plastic carrier bags (strictly banned at customs)',
      'Keep shells/carved wood receipts handy & pack them in checked luggage',
      'Depart Olacoco at least 3.5 hours before your international flight',
    ],
    links: [
      { label: 'Map: ZNZ Airport', url: 'https://google.com' },
    ],
  },
];

const RESTAURANTS = [
  {
    area: 'Pingwe (20 min north)',
    naijaPick: true,
    name: 'Naija Flavors by Chef Ofonime',
    cuisine: 'Authentic Nigerian & Seafood',
    price: '30k–65k TZS',
    payment: 'Cash & Card',
    highlight: 'Cooked by Nigerian Chef Ofonime right across from The Rock Restaurant—proper Nigerian dishes with a 180° turquoise ocean view.',
    mapUrl: 'https://google.com',
  },
  {
    area: 'Paje (15 min north)',
    naijaPick: true,
    name: 'JAMZIBAR™',
    cuisine: 'Spicy Jamaican-Swahili Fusion',
    price: '20k–50k TZS',
    payment: 'Card & Cash',
    highlight: 'Bold heat & seasoning similar to Nigerian flavors: spicy jerk wings, curried goat, fried plantain, rice & beans, and stewed or fried whole fish.',
    mapUrl: 'https://google.com',
  },
  {
    area: 'Jambiani',
    naijaPick: true,
    name: "Jiwe's Swahili Kitchen",
    cuisine: 'Hearty Swahili & Fried Fish',
    price: '20k–30k TZS',
    payment: 'Cash Only',
    highlight: 'Big portions of whole deep-fried fish (Kukaanga), chicken biryani with rich roasted onion sauce, spiced beans, and ugali (swallow).',
    mapUrl: 'https://google.com',
  },
  {
    area: 'Jambiani',
    naijaPick: true,
    name: 'Chez Hassan',
    cuisine: 'Pepper Steak & Spiced Grill',
    price: '20k–30k TZS',
    payment: 'Cash Only',
    highlight: 'Right in Jambiani; known for beef fillet pepper steak, charcoal-grilled fish, and aromatic spiced pilau rice.',
    mapUrl: 'https://google.com',
  },
  {
    area: 'Jambiani',
    naijaPick: true,
    name: 'Zawadi Jambiani Restaurant',
    cuisine: 'Charcoal Skewers (Suya-style) & Fish',
    price: '10k–20k TZS',
    payment: 'Cash Only',
    highlight: 'Walking distance in Jambiani village; try the charcoal-grilled Seafood Mishkaki (skewers), grilled whole fish, and spiced octopus pilau.',
    mapUrl: 'https://google.com',
  },
  {
    area: 'Paje (12 min north)',
    naijaPick: true,
    name: "Africana's BBQ",
    cuisine: 'African BBQ & Spiced Soup',
    price: '20k–30k TZS',
    payment: 'Cash Only',
    highlight: 'Lively local BBQ spot famous for grilled goat (nyama choma), spiced fish soup, and rich Zanzibari pilau & biryani.',
    mapUrl: 'https://google.com',
  },
  {
    area: 'Jambiani',
    naijaPick: false,
    name: 'Pishi Restaurant',
    cuisine: 'Fresh Local Seafood & Grill',
    price: '20k–30k TZS',
    payment: 'Cash Only',
    highlight: 'Generous portions of grilled prawns, coconut-crusted fish, and fish in peanut sauce.',
    mapUrl: 'https://google.com',
  },
  {
    area: 'Jambiani',
    naijaPick: false,
    name: 'Fadhil Restaurant',
    cuisine: 'Local Fisherman Seafood',
    price: '20k–30k TZS',
    payment: 'Cash Only',
    highlight: 'Open 24 hours right behind the beachfront; famous for peanut-crusted fish & grilled lobster.',
    mapUrl: 'https://google.com',
  },
  {
    area: 'Jambiani',
    naijaPick: false,
    name: 'Sharazad The View',
    cuisine: 'Zanzibari-Mediterranean Fusion',
    price: '40k–65k TZS',
    payment: 'Card & Cash',
    highlight: 'Elevated ocean views, crab linguine, and seafood platters. Best at high tide (note: 12+ age policy for pool/daybeds).',
    mapUrl: 'https://google.com',
  },
  {
    area: 'Jambiani',
    naijaPick: false,
    name: 'Pompetti Restaurant',
    cuisine: 'Italian & Wood-Fired Pizza',
    price: '20k–50k TZS',
    payment: 'Card & Cash',
    highlight: 'Great when the kids want familiar pizza, pasta, or coffee; also screens live sports.',
    mapUrl: 'https://google.com',
  },
  {
    area: 'Paje (10 min north)',
    naijaPick: false,
    name: 'ZanziBarista',
    cuisine: 'Specialty Coffee & Seafood',
    price: '25k–55k TZS',
    payment: 'Cash preferred (5% card fee)',
    highlight: 'Best espresso in Paje, two-level ocean deck, octopus risotto, and resident giant tortoises for kids to spot.',
    mapUrl: 'https://google.com',
  },
];

const PACKING_ESSENTIALS = [
  'Passports (needed for SIM card registration at ZNZ airport)',
  'Crisp US Dollar bills printed 2009 or newer (older bills rejected)',
  'Reef / water shoes (essential for low-tide sandbar walks & sea urchins)',
  'Reef-safe sunscreen, sunglasses & sun hats',
  'Mosquito repellent (DEET or Picaridin) & light long pants for Jozani Forest',
  'ZERO single-use plastic shopping bags (strictly banned in Zanzibar)',
];

export default function App() {
  const [activeTab, setActiveTab] = useState('itinerary'); // 'itinerary' | 'food' | 'tides'
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [usdAmount, setUsdAmount] = useState('50');
  const [showInfo, setShowInfo] = useState(false);
  const [areaFilter, setAreaFilter] = useState('All');

  // Persistent interactive checkboxes stored in localStorage
  const [checkedItems, setCheckedItems] = useState(() => {
    try {
      const saved = localStorage.getItem('zanzibar_family_checks_v1');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('zanzibar_family_checks_v1', JSON.stringify(checkedItems));
    } catch {
      // Ignore storage errors in private browsing
    }
  }, [checkedItems]);

  const toggleCheck = (key) => {
    setCheckedItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const resetAllChecks = () => {
    setCheckedItems({});
  };

  const current = ITINERARY[selectedIndex];
  const approxTzs = Math.round((parseFloat(usdAmount) || 0) * 2600).toLocaleString();

  // Calculate progress for current day
  const dayTotal = current.checklist.length;
  const dayCompleted = current.checklist.filter((_, idx) => checkedItems[`day-${selectedIndex}-${idx}`]).length;

  const filteredRestaurants = RESTAURANTS.filter((r) => {
    if (areaFilter === 'All') return true;
    if (areaFilter === 'Naija & Spicy') return r.naijaPick;
    return r.area.toLowerCase().includes(areaFilter.toLowerCase());
  });

  return (
    <div className="min-h-screen bg-stone-50 text-slate-800 pb-14 font-sans">
      {/* Header */}
      <header className="bg-teal-800 text-white px-4 pt-6 pb-4 shadow-md">
        <div className="max-w-3xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <p className="text-teal-200 text-xs uppercase tracking-wider font-semibold">
                Dec 22 – Jan 1 • Family Trip Guide
              </p>
              <h1 className="text-2xl sm:text-3xl font-bold mt-1">Zanzibar: Jambiani Basecamp</h1>
              <p className="text-sm text-teal-100 mt-1">
                Staying at <span className="font-semibold underline">Olacoco by Olamanga</span>
              </p>
            </div>
            <button
              onClick={() => setShowInfo(!showInfo)}
              className="bg-amber-400 hover:bg-amber-300 text-slate-900 font-bold text-sm px-4 py-2.5 rounded-xl shadow transition self-start sm:self-auto"
            >
              {showInfo ? 'Hide Essentials' : 'Airport, SIM & Cash'}
            </button>
          </div>

          {/* Primary Navigation Tabs */}
          <nav className="flex gap-2 mt-5 border-t border-teal-700 pt-3">
            {[
              { id: 'itinerary', label: 'Daily Plan & Tasks' },
              { id: 'food', label: 'Restaurants & Food' },
              { id: 'tides', label: 'Tide & Swim Guide' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold transition ${
                  activeTab === tab.id
                    ? 'bg-white text-teal-900 shadow-sm'
                    : 'bg-teal-900/50 text-teal-100 hover:bg-teal-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 mt-6 space-y-6">
        {/* Collapsible Family Essentials & Interactive Packing Checklist */}
        {showInfo && (
          <section className="bg-amber-50 border border-amber-200 rounded-2xl p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-amber-900">Quick Family Survival Guide</h2>
              <button
                onClick={resetAllChecks}
                className="text-xs text-amber-800 underline hover:text-amber-950"
              >
                Reset all checkmarks
              </button>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 text-sm">
              <div className="bg-white p-3.5 rounded-xl border border-amber-100">
                <p className="font-bold text-slate-900">1. SIM Cards at ZNZ Airport</p>
                <p className="text-slate-600 mt-1">
                  Visit SIM desks in Terminal 3 Arrivals. Choose <strong>Zantel</strong> or{' '}
                  <strong>Vodacom</strong> for best Jambiani signal. Passport required.
                </p>
              </div>
              <div className="bg-white p-3.5 rounded-xl border border-amber-100">
                <p className="font-bold text-slate-900">2. Cash & USD Rules</p>
                <p className="text-slate-600 mt-1">
                  <strong>No ATMs in Jambiani!</strong> Change USD (bills must be <strong>2009 or newer</strong>)
                  to TZS at the airport or Stone Town.
                </p>
              </div>
            </div>

            {/* Interactive Family Packing Checklist */}
            <div className="bg-white p-4 rounded-xl border border-amber-100 space-y-2">
              <p className="font-bold text-sm text-slate-900">Pre-Flight & Airport Checklist (Tap to check)</p>
              <div className="space-y-2">
                {PACKING_ESSENTIALS.map((item, idx) => {
                  const key = `pack-${idx}`;
                  const isChecked = !!checkedItems[key];
                  return (
                    <label
                      key={key}
                      className={`flex items-start gap-3 p-2.5 rounded-lg border cursor-pointer transition ${
                        isChecked
                          ? 'bg-emerald-50 border-emerald-200 text-slate-500 line-through'
                          : 'bg-slate-50 border-slate-200 text-slate-800 hover:border-teal-400'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleCheck(key)}
                        className="mt-1 h-4 w-4 accent-teal-700 rounded cursor-pointer"
                      />
                      <span className="text-sm">{item}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Quick Currency Helper */}
            <div className="bg-white p-3.5 rounded-xl border border-amber-100 flex flex-wrap items-center gap-3 text-sm">
              <span className="font-bold text-slate-800">Quick Estimator:</span>
              <div className="flex items-center gap-1">
                <span>$</span>
                <input
                  type="number"
                  value={usdAmount}
                  onChange={(e) => setUsdAmount(e.target.value)}
                  className="w-20 border border-slate-300 rounded-lg px-2 py-1 font-semibold"
                />
                <span>USD</span>
              </div>
              <span className="text-slate-500">≈</span>
              <span className="font-bold text-teal-700 text-base">{approxTzs} TZS</span>
            </div>
          </section>
        )}

        {/* TAB 1: DAILY ITINERARY WITH INTERACTIVE CHECKBOXES */}
        {activeTab === 'itinerary' && (
          <>
            {/* Horizontal Day Selector Pills */}
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                Tap a Day to View & Check Off Activities
              </p>
              <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
                {ITINERARY.map((item, idx) => {
                  const active = idx === selectedIndex;
                  const doneCount = item.checklist.filter((_, cIdx) => checkedItems[`day-${idx}-${cIdx}`]).length;
                  const allDone = doneCount === item.checklist.length;
                  return (
                    <button
                      key={item.day}
                      onClick={() => setSelectedIndex(idx)}
                      className={`shrink-0 px-4 py-2.5 rounded-xl border text-left transition ${
                        active
                          ? 'bg-teal-700 text-white border-teal-700 shadow-sm'
                          : allDone
                          ? 'bg-emerald-50 text-emerald-900 border-emerald-300'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-teal-400'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-xs opacity-85 font-medium">
                        <span>{item.day}</span>
                        {allDone && <span>✓</span>}
                      </div>
                      <div className="text-sm font-bold">{item.date}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Day Card */}
            <article className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 shadow-sm space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="bg-teal-100 text-teal-800 text-xs font-bold px-3 py-1 rounded-full">
                  {current.day} • {current.date}
                </span>
                <div className="flex items-center gap-2">
                  <span className="bg-slate-100 text-slate-700 text-xs font-semibold px-3 py-1 rounded-full">
                    {current.badge}
                  </span>
                  <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full">
                    {dayCompleted}/{dayTotal} Done
                  </span>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900">{current.title}</h2>
                <p className="text-slate-600 mt-1 text-base">{current.summary}</p>
              </div>

              {/* Interactive Step-by-Step Checkboxes */}
              <div className="space-y-2.5">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500">
                  Interactive Family Checklist
                </h3>
                <div className="space-y-2.5">
                  {current.checklist.map((point, i) => {
                    const checkKey = `day-${selectedIndex}-${i}`;
                    const isChecked = !!checkedItems[checkKey];
                    return (
                      <label
                        key={checkKey}
                        className={`flex items-start gap-3.5 p-3.5 rounded-xl border cursor-pointer transition select-none ${
                          isChecked
                            ? 'bg-emerald-50/80 border-emerald-200 text-slate-500'
                            : 'bg-slate-50 border-slate-200 text-slate-800 hover:border-teal-400'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => toggleCheck(checkKey)}
                          className="mt-1 h-5 w-5 accent-teal-700 rounded cursor-pointer shrink-0"
                        />
                        <span
                          className={`text-sm sm:text-base leading-snug ${
                            isChecked ? 'line-through' : ''
                          }`}
                        >
                          {point}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* One-Tap Maps & Tour Links */}
              <div className="pt-2 border-t border-slate-100">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-3">
                  Directions & Booking Links
                </h3>
                <div className="flex flex-wrap gap-2.5">
                  {current.links.map((link, i) => (
                    <a
                      key={i}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 bg-teal-50 hover:bg-teal-100 text-teal-900 border border-teal-200 font-semibold text-sm px-4 py-2.5 rounded-xl transition"
                    >
                      <span>{link.label}</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  ))}
                </div>
              </div>
            </article>

            {/* Bottom Prev / Next Navigation */}
            <div className="flex justify-between gap-4">
              <button
                disabled={selectedIndex === 0}
                onClick={() => setSelectedIndex((i) => Math.max(0, i - 1))}
                className="flex-1 bg-white border border-slate-200 disabled:opacity-40 py-3 rounded-xl font-bold text-sm text-slate-700 shadow-sm"
              >
                ← Previous Day
              </button>
              <button
                disabled={selectedIndex === ITINERARY.length - 1}
                onClick={() => setSelectedIndex((i) => Math.min(ITINERARY.length - 1, i + 1))}
                className="flex-1 bg-teal-700 disabled:opacity-40 py-3 rounded-xl font-bold text-sm text-white shadow-sm"
              >
                Next Day →
              </button>
            </div>
          </>
        )}

        {/* TAB 2: DEDICATED RESTAURANT & FOOD GUIDE */}
        {activeTab === 'food' && (
          <section className="space-y-5">
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
              <h2 className="text-xl font-bold text-slate-900">Where to Eat: Jambiani, Paje & Pingwe</h2>
              <p className="text-sm text-slate-600 mt-1">
                Includes an authentic <strong>Nigerian restaurant in nearby Pingwe</strong> plus local
                spots with pepper steak, whole fried fish, plantain, and suya-style skewers. Many
                Jambiani spots are <strong>cash-only (TZS)</strong>.
              </p>

              {/* Area & Taste Filter Pills */}
              <div className="flex flex-wrap gap-2 mt-4">
                {['All', 'Naija & Spicy', 'Jambiani', 'Paje'].map((area) => (
                  <button
                    key={area}
                    onClick={() => setAreaFilter(area)}
                    className={`px-4 py-1.5 rounded-full text-xs font-bold transition ${
                      areaFilter === area
                        ? 'bg-teal-700 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {area}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {filteredRestaurants.map((spot, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold bg-teal-50 text-teal-800 px-2.5 py-1 rounded-full">
                        {spot.area}
                      </span>
                      <div className="flex items-center gap-1.5">
                        {spot.naijaPick && (
                          <span className="text-xs font-bold bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full">
                            Naija Taste Match
                          </span>
                        )}
                        <span className="text-xs font-semibold text-slate-500">{spot.price}</span>
                      </div>
                    </div>
                    <h3 className="text-lg font-bold text-slate-900">{spot.name}</h3>
                    <p className="text-xs font-semibold text-amber-800">
                      {spot.cuisine} • {spot.payment}
                    </p>
                    <p className="text-sm text-slate-600 leading-relaxed">{spot.highlight}</p>
                  </div>

                  <a
                    href={spot.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 w-full bg-slate-100 hover:bg-teal-50 text-teal-900 font-bold text-xs py-2.5 rounded-xl border border-slate-200 transition"
                  >
                    <span>Open in Google Maps</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* TAB 3: DEDICATED TIDE & SWIM GUIDE */}
        {activeTab === 'tides' && (
          <section className="space-y-5">
            <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-4">
              <div>
                <span className="bg-sky-100 text-sky-900 text-xs font-bold px-3 py-1 rounded-full">
                  Jambiani & East Coast Guide
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-2">
                  Understanding Zanzibar’s Dramatic Tides
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  On Zanzibar’s east coast (Jambiani & Paje), the ocean recedes up to <strong>1–2 km</strong> at
                  low tide and returns every ~6 hours. Planning around the tide makes every beach day better.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="bg-sky-50 border border-sky-200 rounded-xl p-4 space-y-2">
                  <h3 className="font-bold text-sky-950 text-base">High Tide = Swimming & Kayaking</h3>
                  <ul className="text-sm text-sky-900 space-y-1.5 list-disc pl-4">
                    <li>Best time to swim right in front of Olacoco by Olamanga.</li>
                    <li>Turquoise water reaches right up to the white sand and beach bars.</li>
                    <li>Ideal for paddleboarding, kayaking, and boat transfers to The Rock.</li>
                  </ul>
                </div>

                <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 space-y-2">
                  <h3 className="font-bold text-amber-950 text-base">Low Tide = Sandbar & Reef Walks</h3>
                  <ul className="text-sm text-amber-900 space-y-1.5 list-disc pl-4">
                    <li>Walk out onto exposed white sandbars, tide pools, and seaweed farms.</li>
                    <li><strong>Wear reef/water shoes</strong> to protect feet from sharp coral and sea urchins.</li>
                    <li>Great time to visit freshwater sinkholes like <strong>Kuza Cave</strong> instead!</li>
                  </ul>
                </div>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
                <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wider">
                  Check Live Jambiani Tide Times (EAT / UTC+3)
                </h3>
                <p className="text-sm text-slate-600">
                  Tide times shift ~50 minutes later each day. Check a live forecast each morning at breakfast:
                </p>
                <div className="flex flex-wrap gap-2.5">
                  <a
                    href="https://seatemperature.info"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 bg-teal-700 hover:bg-teal-800 text-white font-bold text-sm px-4 py-2.5 rounded-xl transition"
                  >
                    <span>Jambiani 10-Day Tide Forecast</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                  <a
                    href="https://surf-forecast.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 font-bold text-sm px-4 py-2.5 rounded-xl transition"
                  >
                    <span>Zanzibar Tide Chart</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
