import React, { useState, useEffect } from 'react';

const ITINERARY = [
  {
    day: 'Day 1',
    date: 'Dec 22',
    title: 'Arrival, SIMs, Cash & Jambiani Sunset',
    badge: 'Travel & Chill',
    summary: 'Land at ZNZ, get connected, exchange cash, and settle into Olacoco by Olamanga.',
    checklist: [
      'Buy Zantel or Vodacom SIM at Terminal 3 Arrivals (bring passport; ~$10 for 5–10GB)',
      'Exchange crisp 2009+ USD bills to Tanzanian Shillings (TZS) at Al-bashash Bureau (24h)',
      'Take pre-booked transfer or negotiated taxi (~$35–$50 USD, ~55 mins) to Jambiani',
      'Check in at Olacoco by Olamanga (2:00 PM) & enjoy sunset dinner on the beach',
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
      'Christmas grilled seafood & spiced rice feast along Jambiani Beach',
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
    title: 'Paje Kitesurfing & Spicy Caribbean-Swahili Lunch',
    badge: 'Beach & Vibes',
    summary: 'Short hop north to Paje for kitesurfing watching, beach clubs, and bold jerk flavors.',
    checklist: [
      '10-min taxi or tuk-tuk north to Paje Beach',
      'Book an intro kitesurfing lesson or watch hundreds of kites fill the lagoon',
      'Lunch at JAMZIBAR™ in Paje for spicy jerk wings, curried goat, rice & plantain',
    ],
    links: [
      { label: 'Map: Paje Beach', url: 'https://google.com' },
      { label: 'Menu: JAMZIBAR Paje', url: 'http://jamzibar.com' },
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
    summary: 'Eat Nigerian food overlooking The Rock Restaurant in Pingwe, then celebrate NYE in Jambiani.',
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
    category: 'Naija & Bold Flavors',
    naijaPick: true,
    name: 'Naija Flavors by Chef Ofonime',
    cuisine: 'Authentic Nigerian & Seafood',
    price: '30k–65k TZS',
    payment: 'Cash & Card',
    highlight: 'Run by Nigerian Chef Ofonime right across from The Rock Restaurant. Craving proper Nigerian dishes with a 180° turquoise ocean view? This is your #1 spot.',
    mapUrl: 'https://google.com',
  },
  {
    area: 'Paje (10 min north)',
    category: 'Naija & Bold Flavors',
    naijaPick: true,
    name: 'JAMZIBAR™',
    cuisine: 'Spicy Jamaican-Swahili Fusion',
    price: '20k–50k TZS',
    payment: 'Card & Cash',
    highlight: 'Closest flavor profile to Nigerian heat & seasoning: spicy jerk wings, curried goat, fried plantain, rice & beans, and stewed/fried whole fish.',
    mapUrl: 'https://google.com',
  },
  {
    area: 'Jambiani',
    category: 'Naija & Bold Flavors',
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
    category: 'Naija & Bold Flavors',
    naijaPick: true,
    name: 'Chez Hassan',
    cuisine: 'Pepper Steak & Spiced Grill',
    price: '20k–30k TZS',
    payment: 'Cash Only',
    highlight: '4 mins from Olacoco in South Jambiani. Famous for beef fillet pepper steak, grilled octopus/fish, and aromatic pilau rice—plus fast service.',
    mapUrl: 'https://google.com',
  },
  {
    area: 'Jambiani',
    category: 'Naija & Bold Flavors',
    naijaPick: true,
    name: 'Zawadi Jambiani Restaurant',
    cuisine: 'Charcoal Skewers (Suya-style) & Fish',
    price: '10k–20k TZS',
    payment: 'Cash Only',
    highlight: '3-minute walk in Jambiani village. Order the charcoal-grilled Seafood Mishkaki (skewers) and spicy peanut-crusted fish.',
    mapUrl: 'https://google.com',
  },
  {
    area: 'Jambiani',
    category: 'Jambiani Beachfront',
    naijaPick: false,
    name: 'Sharazad The View',
    cuisine: 'Elevated Oceanfront Dining',
    price: '40k–65k TZS',
    payment: 'Card & Cash',
    highlight: 'Stunning high-tide ocean views, crab linguine, and grilled seafood platters. (Note: 12+ age policy for pool/daybeds).',
    mapUrl: 'https://google.com',
  },
  {
    area: 'Jambiani',
    category: 'Jambiani Beachfront',
    naijaPick: false,
    name: 'Pompetti Restaurant',
    cuisine: 'Italian & Wood-Fired Pizza',
    price: '20k–50k TZS',
    payment: 'Card & Cash',
    highlight: 'Great fallback when anyone in the family wants wood-fired pizza, pasta, or to watch live football.',
    mapUrl: 'https://google.com',
  },
  {
    area: 'Paje (10 min north)',
    category: 'Paje Favorites',
    naijaPick: false,
    name: 'ZanziBarista',
    cuisine: 'Specialty Coffee & Seafood',
    price: '25k–55k TZS',
    payment: 'Cash preferred (5% card fee)',
    highlight: 'Two-level ocean deck, best espresso in Paje, octopus risotto, and resident giant tortoises for kids to see.',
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
  const [activeTab, setActiveTab] = useState('itinerary');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [usdAmount, setUsdAmount] = useState('50');
  const [showInfo, setShowInfo] = useState(false);
  const [foodFilter, setFoodFilter] = useState('All');

  const [checkedItems, setCheckedItems] = useState(() => {
    try {
      const saved = localStorage.getItem('zanzibar_family_checks_v2');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('zanzibar_family_checks_v2', JSON.stringify(checkedItems));
    } catch {}
  }, [checkedItems]);

  const toggleCheck = (key) => {
    setCheckedItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const current = ITINERARY[selectedIndex];
  const approxTzs = Math.round((parseFloat(usdAmount) || 0) * 2600).toLocaleString();

  // Overall trip progress
  const totalTasks = ITINERARY.reduce((sum, d) => sum + d.checklist.length, 0);
  const totalDone = ITINERARY.reduce(
    (sum, d, dIdx) =>
      sum + d.checklist.filter((_, cIdx) => checkedItems[`day-${dIdx}-${cIdx}`]).length,
    0
  );
  const progressPercent = Math.round((totalDone / totalTasks) * 100);

  const dayTotal = current.checklist.length;
  const dayCompleted = current.checklist.filter(
    (_, idx) => checkedItems[`day-${selectedIndex}-${idx}`]
  ).length;

  const filteredRestaurants = RESTAURANTS.filter((r) => {
    if (foodFilter === 'All') return true;
    if (foodFilter === 'Naija & Spicy') return r.naijaPick;
    return r.area.toLowerCase().includes(foodFilter.toLowerCase());
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FAF6F0] via-[#F5EFE6] to-[#EDE5D8] text-stone-800 pb-16 font-sans selection:bg-teal-200">
      {/* Resort Hero Header */}
      <header className="relative overflow-hidden bg-gradient-to-br from-teal-950 via-teal-900 to-cyan-900 text-white px-4 pt-7 pb-6 shadow-xl">
        <div className="max-w-3xl mx-auto relative z-10">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/15 px-3 py-1 rounded-full text-xs font-semibold text-amber-200 tracking-wide">
                <span>DEC 22 – JAN 1</span>
                <span>•</span>
                <span>ZANZIBAR FAMILY GUIDE</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-2.5 bg-gradient-to-r from-white via-teal-50 to-amber-100 bg-clip-text text-transparent">
                Jambiani Island Escape
              </h1>
              <p className="text-sm text-teal-100/90 mt-1">
                Home Base:{' '}
                <span className="font-semibold text-white underline decoration-amber-400/80 underline-offset-4">
                  Olacoco by Olamanga
                </span>
              </p>
            </div>

            <button
              onClick={() => setShowInfo(!showInfo)}
              className="bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-300 hover:to-orange-300 text-stone-950 font-bold text-sm px-4 py-3 rounded-2xl shadow-lg shadow-amber-950/20 transition transform active:scale-95 self-start sm:self-auto"
            >
              {showInfo ? '✕ Close Essentials' : '✈ Airport, SIM & Cash'}
            </button>
          </div>

          {/* Overall Trip Progress Bar */}
          <div className="mt-5 bg-white/10 backdrop-blur-sm rounded-2xl p-3.5 border border-white/10">
            <div className="flex justify-between text-xs font-semibold text-teal-100 mb-1.5">
              <span>Family Trip Progress</span>
              <span>
                {totalDone} of {totalTasks} tasks done ({progressPercent}%)
              </span>
            </div>
            <div className="w-full bg-teal-950/70 h-2 rounded-full overflow-hidden">
              <div
                className="bg-gradient-to-r from-amber-300 to-emerald-400 h-full rounded-full transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Glassmorphic Navigation Tabs */}
          <nav className="grid grid-cols-3 gap-2 mt-4 bg-teal-950/50 p-1.5 rounded-2xl border border-white/10">
            {[
              { id: 'itinerary', label: 'Daily Plan' },
              { id: 'food', label: 'Food & Naija' },
              { id: 'tides', label: 'Tide Guide' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold transition ${
                  activeTab === tab.id
                    ? 'bg-white text-teal-950 shadow-md'
                    : 'text-teal-100 hover:bg-white/10'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 mt-6 space-y-6">
        {/* Collapsible Family Essentials Drawer */}
        {showInfo && (
          <section className="bg-white/90 backdrop-blur-md border border-amber-200/80 rounded-3xl p-5 sm:p-6 shadow-lg space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-extrabold text-stone-900">Airport, SIM & Currency Guide</h2>
              <button
                onClick={() => setCheckedItems({})}
                className="text-xs font-semibold text-rose-600 hover:underline"
              >
                Reset checkmarks
              </button>
            </div>

            <div className="grid sm:grid-cols-2 gap-3.5 text-sm">
              <div className="bg-amber-50/70 p-4 rounded-2xl border border-amber-200/60">
                <p className="font-bold text-stone-900">1. SIM Cards at ZNZ Airport</p>
                <p className="text-stone-600 mt-1 leading-relaxed">
                  Buy at Terminal 3 Arrivals. Choose <strong>Zantel</strong> or{' '}
                  <strong>Vodacom</strong> for best Jambiani signal. Passport required.
                </p>
              </div>
              <div className="bg-amber-50/70 p-4 rounded-2xl border border-amber-200/60">
                <p className="font-bold text-stone-900">2. Cash & USD Rules</p>
                <p className="text-stone-600 mt-1 leading-relaxed">
                  <strong>No ATMs in Jambiani!</strong> Change crisp USD (<strong>2009 or newer</strong>)
                  to TZS at the airport or Stone Town.
                </p>
              </div>
            </div>

            {/* Interactive Pre-Flight Checklist */}
            <div className="space-y-2">
              <p className="font-bold text-xs uppercase tracking-wider text-stone-500">
                Family Packing & Airport Checklist
              </p>
              <div className="grid sm:grid-cols-2 gap-2">
                {PACKING_ESSENTIALS.map((item, idx) => {
                  const key = `pack-${idx}`;
                  const isChecked = !!checkedItems[key];
                  return (
                    <label
                      key={key}
                      className={`flex items-start gap-2.5 p-3 rounded-xl border cursor-pointer transition ${
                        isChecked
                          ? 'bg-emerald-50 border-emerald-200 text-stone-400 line-through'
                          : 'bg-stone-50 border-stone-200/80 text-stone-800 hover:border-teal-500'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleCheck(key)}
                        className="mt-0.5 h-4 w-4 accent-teal-700 rounded cursor-pointer"
                      />
                      <span className="text-xs sm:text-sm leading-snug">{item}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Currency Converter */}
            <div className="bg-teal-950 text-white p-4 rounded-2xl flex flex-wrap items-center justify-between gap-3 text-sm">
              <div className="flex items-center gap-2">
                <span className="font-bold text-teal-200">Quick TZS Estimator:</span>
                <div className="flex items-center bg-white/10 rounded-xl px-2.5 py-1 border border-white/15">
                  <span className="text-amber-300 font-bold mr-1">$</span>
                  <input
                    type="number"
                    value={usdAmount}
                    onChange={(e) => setUsdAmount(e.target.value)}
                    className="w-16 bg-transparent font-bold text-white focus:outline-none"
                  />
                </div>
              </div>
              <div className="text-base font-extrabold text-amber-300">≈ {approxTzs} TZS</div>
            </div>
          </section>
        )}

        {/* TAB 1: DAILY ITINERARY */}
        {activeTab === 'itinerary' && (
          <>
            {/* Horizontal Day Selector */}
            <div>
              <div className="flex gap-2.5 overflow-x-auto pb-2 no-scrollbar">
                {ITINERARY.map((item, idx) => {
                  const active = idx === selectedIndex;
                  const doneCount = item.checklist.filter(
                    (_, cIdx) => checkedItems[`day-${idx}-${cIdx}`]
                  ).length;
                  const allDone = doneCount === item.checklist.length;
                  return (
                    <button
                      key={item.day}
                      onClick={() => setSelectedIndex(idx)}
                      className={`flex-shrink-0 px-4 py-3 rounded-2xl border text-left transition transform ${
                        active
                          ? 'bg-teal-900 text-white border-teal-900 shadow-md -translate-y-0.5'
                          : allDone
                          ? 'bg-emerald-50/90 text-emerald-950 border-emerald-300'
                          : 'bg-white/85 text-stone-700 border-stone-200/80 hover:border-teal-500'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-wider opacity-80 font-bold">
                        <span>{item.day}</span>
                        {allDone && <span className="text-emerald-500">✓</span>}
                      </div>
                      <div className="text-sm font-extrabold mt-0.5">{item.date}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Main Day Card */}
            <article className="bg-white/95 backdrop-blur-sm rounded-3xl border border-stone-200/80 p-6 sm:p-8 shadow-sm space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="bg-teal-900 text-white text-xs font-bold px-3.5 py-1.5 rounded-full">
                    {current.day} • {current.date}
                  </span>
                  <span className="bg-amber-100 text-amber-900 text-xs font-bold px-3 py-1.5 rounded-full">
                    {current.badge}
                  </span>
                </div>
                <span className="bg-emerald-100 text-emerald-900 text-xs font-extrabold px-3 py-1.5 rounded-full">
                  {dayCompleted}/{dayTotal} Done
                </span>
              </div>

              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight">
                  {current.title}
                </h2>
                <p className="text-stone-600 mt-1.5 text-base leading-relaxed">{current.summary}</p>
              </div>

              {/* Interactive Checklist */}
              <div className="space-y-3">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-stone-400">
                  Tap to Check Off Tasks
                </h3>
                <div className="space-y-2.5">
                  {current.checklist.map((point, i) => {
                    const checkKey = `day-${selectedIndex}-${i}`;
                    const isChecked = !!checkedItems[checkKey];
                    return (
                      <label
                        key={checkKey}
                        className={`flex items-start gap-3.5 p-4 rounded-2xl border cursor-pointer transition select-none ${
                          isChecked
                            ? 'bg-emerald-50/70 border-emerald-200/80 text-stone-400'
                            : 'bg-[#FAF8F5] border-stone-200/80 text-stone-800 hover:border-teal-500 hover:bg-white'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => toggleCheck(checkKey)}
                          className="mt-1 h-5 w-5 accent-teal-800 rounded-md cursor-pointer flex-shrink-0"
                        />
                        <span
                          className={`text-sm sm:text-base leading-relaxed ${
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

              {/* Action Buttons */}
              <div className="pt-4 border-t border-stone-100">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-stone-400 mb-3">
                  Directions & Bookings
                </h3>
                <div className="flex flex-wrap gap-2.5">
                  {current.links.map((link, i) => (
                    <a
                      key={i}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 bg-teal-50 hover:bg-teal-900 hover:text-white text-teal-950 border border-teal-200 font-bold text-sm px-4 py-2.5 rounded-xl transition"
                    >
                      <span>{link.label}</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  ))}
                </div>
              </div>
            </article>

            {/* Bottom Navigation */}
            <div className="flex justify-between gap-3">
              <button
                disabled={selectedIndex === 0}
                onClick={() => setSelectedIndex((i) => Math.max(0, i - 1))}
                className="flex-1 bg-white border border-stone-200 disabled:opacity-40 py-3.5 rounded-2xl font-bold text-sm text-stone-700 shadow-sm hover:bg-stone-50 transition"
              >
                ← Previous Day
              </button>
              <button
                disabled={selectedIndex === ITINERARY.length - 1}
                onClick={() => setSelectedIndex((i) => Math.min(ITINERARY.length - 1, i + 1))}
                className="flex-1 bg-teal-900 hover:bg-teal-800 disabled:opacity-40 py-3.5 rounded-2xl font-bold text-sm text-white shadow-sm transition"
              >
                Next Day →
              </button>
            </div>
          </>
        )}

        {/* TAB 2: FOOD & NIGERIAN TASTE GUIDE */}
        {activeTab === 'food' && (
          <section className="space-y-5">
            <div className="bg-white/95 rounded-3xl border border-stone-200/80 p-6 shadow-sm space-y-4">
              <div>
                <span className="bg-emerald-100 text-emerald-900 text-xs font-extrabold px-3 py-1 rounded-full">
                  Curated for Nigerian & Bold Palates
                </span>
                <h2 className="text-2xl font-extrabold text-stone-900 mt-2">
                  Where to Eat Around Jambiani
                </h2>
                <p className="text-sm text-stone-600 mt-1 leading-relaxed">
                  Includes an authentic <strong>Nigerian restaurant in nearby Pingwe</strong>, spicy
                  Caribbean-Swahili spots with plantain & curried goat, and Jambiani’s best spots for
                  pepper steak, whole fried fish, and suya-style skewers.
                </p>
              </div>

              {/* Filter Pills */}
              <div className="flex flex-wrap gap-2">
                {['All', 'Naija & Spicy', 'Jambiani', 'Paje'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setFoodFilter(tab)}
                    className={`px-4 py-2 rounded-xl text-xs font-extrabold transition ${
                      foodFilter === tab
                        ? 'bg-teal-900 text-white shadow-sm'
                        : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {filteredRestaurants.map((spot, idx) => (
                <div
                  key={idx}
                  className={`rounded-3xl border p-5 shadow-sm flex flex-col justify-between space-y-4 transition hover:shadow-md ${
                    spot.naijaPick
                      ? 'bg-gradient-to-br from-white to-emerald-50/40 border-emerald-200'
                      : 'bg-white border-stone-200/80'
                  }`}
                >
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold bg-teal-900/10 text-teal-950 px-3 py-1 rounded-full">
                        {spot.area}
                      </span>
                      {spot.naijaPick && (
                        <span className="text-[11px] font-extrabold bg-emerald-600 text-white px-2.5 py-0.5 rounded-full">
                          Naija Taste Match
                        </span>
                      )}
                    </div>

                    <div>
                      <h3 className="text-lg font-extrabold text-stone-900">{spot.name}</h3>
                      <p className="text-xs font-bold text-amber-800 mt-0.5">
                        {spot.cuisine} • {spot.price} ({spot.payment})
                      </p>
                    </div>

                    <p className="text-sm text-stone-600 leading-relaxed">{spot.highlight}</p>
                  </div>

                  <a
                    href={spot.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 w-full bg-stone-900 hover:bg-teal-900 text-white font-bold text-xs py-3 rounded-xl transition"
                  >
                    <span>Open in Google Maps</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* TAB 3: TIDE & SWIM GUIDE */}
        {activeTab === 'tides' && (
          <section className="bg-white/95 rounded-3xl border border-stone-200/80 p-6 sm:p-8 shadow-sm space-y-6">
            <div>
              <span className="bg-sky-100 text-sky-900 text-xs font-extrabold px-3 py-1 rounded-full">
                Jambiani East Coast Guide
              </span>
              <h2 className="text-2xl font-extrabold text-stone-900 mt-2">
                How Zanzibar’s Tides Work
              </h2>
              <p className="text-sm text-stone-600 mt-1.5 leading-relaxed">
                In Jambiani, the ocean pulls back up to <strong>1–2 km</strong> at low tide and
                returns every ~6 hours. Check the tide each morning at breakfast!
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-gradient-to-br from-sky-50 to-cyan-50 border border-sky-200 rounded-2xl p-5 space-y-2">
                <h3 className="font-extrabold text-sky-950 text-base">
                  High Tide = Beach Swimming
                </h3>
                <ul className="text-sm text-sky-900 space-y-2 list-disc pl-4">
                  <li>Best time to swim right outside Olacoco by Olamanga.</li>
                  <li>Warm turquoise water reaches right up to the white sand.</li>
                  <li>Ideal for kayaking and boat rides to The Rock Restaurant.</li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200 rounded-2xl p-5 space-y-2">
                <h3 className="font-extrabold text-amber-950 text-base">
                  Low Tide = Reef Walks & Caves
                </h3>
                <ul className="text-sm text-amber-900 space-y-2 list-disc pl-4">
                  <li>Walk out to exposed white sandbars and seaweed farms.</li>
                  <li>
                    <strong>Wear water shoes</strong> to avoid sea urchins and sharp coral.
                  </li>
                  <li>
                    Best window to swim in freshwater sinkholes like <strong>Kuza Cave</strong>!
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-[#FAF8F5] border border-stone-200 rounded-2xl p-5 space-y-3">
              <h3 className="font-extrabold text-stone-900 text-xs uppercase tracking-wider">
                Live Jambiani Tide Charts (EAT / UTC+3)
              </h3>
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://seatemperature.info"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 bg-teal-900 hover:bg-teal-800 text-white font-bold text-sm px-4 py-3 rounded-xl transition"
                >
                  <span>Jambiani 10-Day Tide Forecast</span>
                  <span aria-hidden="true">↗</span>
                </a>
                <a
                  href="https://surf-forecast.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 bg-white hover:bg-stone-100 text-stone-800 border border-stone-300 font-bold text-sm px-4 py-3 rounded-xl transition"
                >
                  <span>Zanzibar Tide Chart</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
