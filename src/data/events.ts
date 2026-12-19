export type TicketTierName = "General" | "VIP" | "VVIP" | "Student" | "Early Bird" | "Free";

export type TicketTier = {
  name: TicketTierName;
  price: number;
  seats: number;
  perks: string[];
};

export type Organizer = {
  id: string;
  name: string;
  avatar: string;
  bio: string;
  rating: number;
  eventsHosted: number;
  city: string;
};

export type EventReview = {
  id: string;
  author: string;
  avatar: string;
  rating: number;
  date: string;
  body: string;
};

export type EventMode = "online" | "offline";
export type EntryType = "free" | "paid";
export type RegistrationType = "ticket" | "registration";
export type TimeSlot = "Morning" | "Afternoon" | "Evening";

export type EventItem = {
  id: string;
  slug: string;
  title: string;
  category: string;
  eventType: string;
  tagline: string;
  description: string;
  banner: string;
  gallery: string[];
  venue: string;
  city: string;
  country: string;
  mapLink: string;
  startDate: string;
  endDate: string;
  startTime: string;
  endTime: string;
  capacity: number;
  seatsLeft: number;
  rating: number;
  reviewCount: number;
  featured: boolean;
  trending: boolean;
  tags: string[];
  facilities: string[];
  price: number;
  entry: EntryType;
  registration: RegistrationType;
  mode: EventMode;
  familyFriendly: boolean;
  studentFriendly: boolean;
  ageLimit: string;
  timeSlot: TimeSlot;
  agenda: { time: string; title: string; detail: string }[];
  tickets: TicketTier[];
  organizerId: string;
  reviews: EventReview[];
};

export const CATEGORIES = [
  { name: "Music", icon: "Music" },
  { name: "Sports", icon: "Trophy" },
  { name: "Fitness", icon: "Dumbbell" },
  { name: "Gaming", icon: "Gamepad2" },
  { name: "Festival", icon: "PartyPopper" },
] as const;

export const CITIES = ["Kathmandu", "Pokhara", "Lalitpur", "Bhaktapur", "Chitwan"] as const;

export const TIME_SLOTS = ["Morning", "Afternoon", "Evening"] as const;

export const AGE_LIMITS = ["All ages", "13+", "16+", "18+"] as const;

export const FACILITIES = [
  "Parking",
  "Food",
  "WiFi",
  "Certificate",
  "Accommodation",
  "Live Music",
  "Workshop",
  "Networking",
];

export const ORGANIZERS: Organizer[] = [
  {
    id: "org-1",
    name: "Box Office Nepal",
    city: "Kathmandu",
    rating: 4.9,
    eventsHosted: 128,
    bio: "Nepal's leading concert and festival promoter managing headline shows and stadium tours since 2011.",
    avatar:
      "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=200&q=70&auto=format&fit=crop",
  },
  {
    id: "org-2",
    name: "Everest Live Events",
    city: "Kathmandu",
    rating: 4.8,
    eventsHosted: 74,
    bio: "Full-service event company specialising in college festivals, award nights and corporate shows.",
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=70&auto=format&fit=crop",
  },
  {
    id: "org-3",
    name: "Kathmandu Music House",
    city: "Kathmandu",
    rating: 4.7,
    eventsHosted: 91,
    bio: "Independent venue-based promoters running band nights, open mics and intimate acoustic sessions.",
    avatar:
      "https://images.unsplash.com/photo-1502685104226-ee32379fefbe?w=200&q=70&auto=format&fit=crop",
  },
  {
    id: "org-4",
    name: "Nepal Esports",
    city: "Kathmandu",
    rating: 4.7,
    eventsHosted: 45,
    bio: "Community-driven esports organisers running online qualifiers and LAN finals across Nepal.",
    avatar:
      "https://images.unsplash.com/photo-1511367461989-f85a21fda167?w=200&q=70&auto=format&fit=crop",
  },
  {
    id: "org-5",
    name: "Run Nepal",
    city: "Kathmandu",
    rating: 4.8,
    eventsHosted: 39,
    bio: "Organisers of city runs, trail events and charity rides with medical and volunteer support at every kilometre.",
    avatar:
      "https://images.unsplash.com/photo-1517832606299-7ae9b720a186?w=200&q=70&auto=format&fit=crop",
  },
  {
    id: "org-6",
    name: "KTM Sports Collective",
    city: "Kathmandu",
    rating: 4.5,
    eventsHosted: 27,
    bio: "Community sports group running futsal, volleyball and basketball tournaments for all levels.",
    avatar:
      "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=200&q=70&auto=format&fit=crop",
  },
  {
    id: "org-7",
    name: "Nepal Fitness Collective",
    city: "Kathmandu",
    rating: 4.6,
    eventsHosted: 22,
    bio: "CrossFit-style and hybrid fitness event specialists backed by certified local coaches.",
    avatar:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=200&q=70&auto=format&fit=crop",
  },
  {
    id: "org-8",
    name: "Heritage Nepal Foundation",
    city: "Kathmandu",
    rating: 4.9,
    eventsHosted: 57,
    bio: "Cultural programme organisers working with communities on Teej, Indra Jatra, Dashain and Tihar.",
    avatar:
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=200&q=70&auto=format&fit=crop",
  },
  {
    id: "org-9",
    name: "College Events Nepal",
    city: "Kathmandu",
    rating: 4.6,
    eventsHosted: 63,
    bio: "Student-union friendly organisers running battle of bands, college fests and youth cultural nights.",
    avatar:
      "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=200&q=70&auto=format&fit=crop",
  },
  {
    id: "org-10",
    name: "Helambu Trail & Adventure",
    city: "Pokhara",
    rating: 4.7,
    eventsHosted: 18,
    bio: "Guided sunrise hikes, trail events and outdoor wellness experiences run by certified local guides.",
    avatar:
      "https://images.unsplash.com/photo-1508672019048-805c876b67e2?w=200&q=70&auto=format&fit=crop",
  },
];

const IMG = (id: string, w = 1200) =>
  `https://images.unsplash.com/${id}?w=${w}&q=75&auto=format&fit=crop`;

function tiers(base: number, seats: number): TicketTier[] {
  return [
    {
      name: "Early Bird",
      price: Math.round(base * 0.7),
      seats: Math.round(seats * 0.08),
      perks: ["Limited release", "Standard entry"],
    },
    {
      name: "Student",
      price: Math.round(base * 0.55),
      seats: Math.round(seats * 0.1),
      perks: ["Valid student ID required"],
    },
    {
      name: "General",
      price: base,
      seats: Math.round(seats * 0.55),
      perks: ["General admission", "Event app access"],
    },
    {
      name: "VIP",
      price: Math.round(base * 2.1),
      seats: Math.round(seats * 0.2),
      perks: ["Priority entry", "Lounge access", "Welcome drink"],
    },
    {
      name: "VVIP",
      price: Math.round(base * 3.8),
      seats: Math.round(seats * 0.05),
      perks: ["Front row", "Meet & greet", "Dedicated host", "Gift bag"],
    },
  ];
}

function tiersForCategory(category: string, base: number, seats: number): TicketTier[] {
  const all = tiers(base, seats);
  if (category === "Music") return all;
  return all.filter((t) => t.name === "Early Bird" || t.name === "Student" || t.name === "General");
}

function freeTiers(seats: number): TicketTier[] {
  return [{ name: "Free", price: 0, seats, perks: ["Free entry", "No ticket required"] }];
}

const AGENDA = [
  {
    time: "09:00",
    title: "Doors & registration",
    detail: "Check-in, welcome and orientation for first-time guests.",
  },
  {
    time: "10:30",
    title: "Opening session",
    detail: "Headline session setting the theme for the day.",
  },
  {
    time: "12:30",
    title: "Lunch & break",
    detail: "Catered lunch and a chance to network with the crowd.",
  },
  {
    time: "14:00",
    title: "Main programme",
    detail: "Core activities, workshops and featured slots.",
  },
  { time: "17:30", title: "Wrap-up", detail: "Closing act followed by the after-party." },
];

const REVIEW_POOL: Omit<EventReview, "id">[] = [
  {
    author: "Aarati Sharma",
    avatar: IMG("photo-1494790108377-be9c29b29330", 100),
    rating: 5,
    date: "2 weeks ago",
    body: "Great sound, on-time start and easy entry with the QR ticket. Already waiting for the next one.",
  },
  {
    author: "Sunil Thapa",
    avatar: IMG("photo-1500648767791-00dcc994a43e", 100),
    rating: 4,
    date: "1 month ago",
    body: "Good organisation for the price. Entry via taxi drop-off got a bit crowded, but the show itself ran well.",
  },
  {
    author: "Puja K.C.",
    avatar: IMG("photo-1438761681033-6461ffad8d80", 100),
    rating: 5,
    date: "1 month ago",
    body: "Took the whole family — clean venue, kid-friendly entry and enough food stalls to keep everyone happy.",
  },
  {
    author: "Bibek Shrestha",
    avatar: IMG("photo-1507003211169-0a1dd7228f2d", 100),
    rating: 4,
    date: "2 months ago",
    body: "Instant confirmation and the help desk answered my WhatsApp within minutes. Decent crowd management.",
  },
];

function reviews(seed: number): EventReview[] {
  return REVIEW_POOL.map((r, i) => ({ ...r, id: `rev-${seed}-${i}` }));
}

type Seed = {
  title: string;
  category: string;
  eventType: string;
  tagline: string;
  description: string;
  banner: string;
  gallery: string[];
  venue: string;
  city: string;
  country: string;
  date: string;
  price: number;
  capacity: number;
  seatsLeft: number;
  rating: number;
  org: string;
  featured?: boolean;
  trending?: boolean;
  tags: string[];
  facilities: string[];
  entry: EntryType;
  registration: RegistrationType;
  mode: EventMode;
  familyFriendly: boolean;
  studentFriendly: boolean;
  ageLimit: string;
  timeSlot: TimeSlot;
  tickets?: TicketTier[];
};

const GMUSIC = [
  IMG("photo-1470229722913-7c0e2dbbafd3", 900),
  IMG("photo-1459749411175-04bf5292ceea", 900),
  IMG("photo-1493225457124-a3eb161ffa5f", 900),
];
const GSPORT = [
  IMG("photo-1452626038306-9aae5e071dd3", 900),
  IMG("photo-1579952363873-27f3bade9f55", 900),
  IMG("photo-1546519638-68e109498ffc", 900),
];
const GFIT = [
  IMG("photo-1544367567-0f2fcb009e0b", 900),
  IMG("photo-1517836357463-d25dfeac3438", 900),
  IMG("photo-1506126613408-eca07ce68773", 900),
];
const GGAME = [
  IMG("photo-1511512578047-dfb367046420", 900),
  IMG("photo-1592155931584-901ac15763e3", 900),
  IMG("photo-1542751371-adc38448a05e", 900),
];
const GFEST = [
  IMG("photo-1533174072545-7a4b6ad7a6c3", 900),
  IMG("photo-1519671482749-fd09be7ccebf", 900),
  IMG("photo-1555939594-58d7cb561ad1", 900),
];

const SEEDS: Seed[] = [
  // ──────────────────── MUSIC ────────────────────────────
  {
    title: "Sajjan Raj Vaidya: Live in Kathmandu",
    category: "Music",
    eventType: "Concert",
    tagline: "The Katha hitmaker returns with a full band arena show",
    description:
      "Sajjan Raj Vaidya headlines Kathmandu with his signature blend of indie-pop and modern Nepali stories. Expect 'Katha', 'Bir Bikram' and newer singles backed by a full live band, cinematic lights and a long-awaited meet-and-greet for VIP ticket holders.",
    banner: "/sajjan.jpg",
    gallery: GMUSIC,
    venue: "Marriott Grande Garden",
    city: "Kathmandu",
    country: "Nepal",
    date: "2026-10-17",
    price: 2000,
    capacity: 3000,
    seatsLeft: 900,
    rating: 4.9,
    org: "org-1",
    featured: true,
    trending: true,
    tags: ["Headline", "Indie-pop", "Full band"],
    facilities: ["Parking", "Food", "WiFi"],
    entry: "paid",
    registration: "ticket",
    mode: "offline",
    familyFriendly: false,
    studentFriendly: true,
    ageLimit: "18+",
    timeSlot: "Evening",
    tickets: [
      {
        name: "Early Bird",
        price: 1400,
        seats: 50,
        perks: ["Limited release", "Standard entry"],
      },
      {
        name: "Student",
        price: 1100,
        seats: 100,
        perks: ["Valid student ID required"],
      },
      {
        name: "General",
        price: 2000,
        seats: 1500,
        perks: ["General admission", "Event app access"],
      },
      {
        name: "VIP",
        price: 4200,
        seats: 500,
        perks: ["Priority entry", "Lounge access", "Welcome drink"],
      },
      {
        name: "VVIP",
        price: 7600,
        seats: 200,
        perks: ["Front row", "Meet & greet", "Dedicated host", "Gift bag"],
      },
    ],
  },
  {
    title: "John Chamling Rai Acoustic Night",
    category: "Music",
    eventType: "Acoustic Session",
    tagline: "Folk-rock storytelling with The Locals, up close",
    description:
      "John Chamling Rai and The Locals strip back the amps for an acoustic evening of storytelling, mountain melodies and singalong classics. A rare small-room show at The Jazz Upstairs with just 120 seats.",
    banner: "/john.jpg",
    gallery: GMUSIC,
    venue: "The Jazz Upstairs, Jhamel",
    city: "Kathmandu",
    country: "Nepal",
    date: "2026-09-26",
    price: 800,
    capacity: 120,
    seatsLeft: 34,
    rating: 4.8,
    org: "org-3",
    trending: true,
    tags: ["Acoustic", "Folk-rock", "Intimate"],
    facilities: ["Food", "WiFi"],
    entry: "paid",
    registration: "ticket",
    mode: "offline",
    familyFriendly: false,
    studentFriendly: true,
    ageLimit: "18+",
    timeSlot: "Evening",
  },
  {
    title: "Yabesh Thapa: Band Night at Purple Haze",
    category: "Music",
    eventType: "Band Night",
    tagline: "Yabesh Thapa - a night of rock and memorabilia",
    description:
      "Yabesh Thapa plays a no-frills band night at Thamel's favourite rock bar. Expect setlists spanning his most streamed singles, a few classic covers, and a packed room of regulars who never miss a weekend show.",
    banner: "/yabesh.jpg",
    gallery: GMUSIC,
    venue: "Purple Haze Rock Bar, Thamel",
    city: "Kathmandu",
    country: "Nepal",
    date: "2026-10-08",
    price: 600,
    capacity: 150,
    seatsLeft: 48,
    rating: 4.7,
    org: "org-3",
    tags: ["Rock", "Thamel", "Weekend"],
    facilities: ["Food", "WiFi"],
    entry: "paid",
    registration: "ticket",
    mode: "offline",
    familyFriendly: false,
    studentFriendly: true,
    ageLimit: "18+",
    timeSlot: "Evening",
  },
  {
    title: "Swar Live at Cool Pool",
    category: "Music",
    eventType: "Band Night",
    tagline: "Swar brings the riffs to Pulchowk",
    description:
      "Pulchowk's legendary rock haunt hosts Swar for a night of driving riffs and big choruses. A student favourite, this is an affordable way to catch one of Nepal's most-toured rock bands in a close-up room.",
    banner: "/swar.jpg",
    gallery: GMUSIC,
    venue: "Cool Pool, Pulchowk",
    city: "Lalitpur",
    country: "Nepal",
    date: "2026-10-15",
    price: 500,
    capacity: 300,
    seatsLeft: 110,
    rating: 4.6,
    org: "org-3",
    tags: ["Rock", "Live", "Pulchowk"],
    facilities: ["Food", "WiFi"],
    entry: "paid",
    registration: "ticket",
    mode: "offline",
    familyFriendly: false,
    studentFriendly: true,
    ageLimit: "18+",
    timeSlot: "Evening",
  },
  {
    title: "College Battle of the Bands feat. Sushant KC",
    category: "Music",
    eventType: "College Concert",
    tagline: "12 student bands, one stage, Sushant KC to close",
    description:
      "An afternoon of campus music featuring twelve college bands battling for studio time, followed by a headline set from Sushant KC on the Prime College grounds. Student tickets are kept at Rs. 300 so everyone can attend.",
    banner: IMG("photo-1533174072545-7a4b6ad7a6c3"),
    gallery: GMUSIC,
    venue: "Prime College Ground, Khusibu",
    city: "Kathmandu",
    country: "Nepal",
    date: "2026-10-31",
    price: 300,
    capacity: 2000,
    seatsLeft: 780,
    rating: 4.7,
    org: "org-9",
    featured: true,
    tags: ["Battle of bands", "College", "Youth"],
    facilities: ["Parking", "Food"],
    entry: "paid",
    registration: "ticket",
    mode: "offline",
    familyFriendly: true,
    studentFriendly: true,
    ageLimit: "All ages",
    timeSlot: "Afternoon",
  },
  {
    title: "Kathmandu Sessions: Open Mic + Local Acts",
    category: "Music",
    eventType: "Open Mic",
    tagline: "Free stage for Kathmandu's next artists",
    description:
      "A monthly free open mic at Moksh Lounge where anyone can take the stage — poets, guitarists, rappers and first-timers. Sign up at the door; seating is first come, first served.",
    banner: IMG("photo-1514525253161-7a46d19cd819"),
    gallery: GMUSIC,
    venue: "Moksh Lounge, Lazimpat",
    city: "Kathmandu",
    country: "Nepal",
    date: "2026-09-25",
    price: 0,
    capacity: 120,
    seatsLeft: 40,
    rating: 4.6,
    org: "org-3",
    tags: ["Open mic", "Community", "Free"],
    facilities: ["Food", "WiFi"],
    entry: "free",
    registration: "registration",
    mode: "offline",
    familyFriendly: true,
    studentFriendly: true,
    ageLimit: "All ages",
    timeSlot: "Evening",
  },

  // ──────────────────── SPORTS ───────────────────────────
  {
    title: "Kathmandu Futsal League 2083",
    category: "Sports",
    eventType: "Futsal Tournament",
    tagline: "32 teams, two weeks, one indoor title",
    description:
      "The city's futsal teams battle across two weekends of round-robin football on indoor pitches at Baneshwor. Registration includes match kit, refs and a Saturday trophy night with a Rs. 50,000 cash pool for the winners.",
    banner: IMG("photo-1579952363873-27f3bade9f55"),
    gallery: GSPORT,
    venue: "Deltin Futsal, Baneshwor",
    city: "Kathmandu",
    country: "Nepal",
    date: "2026-10-11",
    price: 500,
    capacity: 200,
    seatsLeft: 76,
    rating: 4.5,
    org: "org-6",
    tags: ["Futsal", "Tournament", "Indoor"],
    facilities: ["Parking", "Food"],
    entry: "paid",
    registration: "ticket",
    mode: "offline",
    familyFriendly: false,
    studentFriendly: true,
    ageLimit: "13+",
    timeSlot: "Afternoon",
  },
  {
    title: "Chitwan T20 Cricket League: Qualifiers",
    category: "Sports",
    eventType: "Cricket Tournament",
    tagline: "Club cricket under the Chitwan sun",
    description:
      "Qualifying rounds of the Chitwan T20 league at Gaida Ghar Ground in Sauraha. Watch local clubs go hard for a place in the finals, with food stalls, commentary and family seating along the boundary.",
    banner: IMG("photo-1579952363873-27f3bade9f55"),
    gallery: GSPORT,
    venue: "Gaida Ghar Ground, Sauraha",
    city: "Chitwan",
    country: "Nepal",
    date: "2026-11-21",
    price: 700,
    capacity: 3000,
    seatsLeft: 1400,
    rating: 4.6,
    org: "org-6",
    trending: true,
    tags: ["Cricket", "T20", "Chitwan"],
    facilities: ["Parking", "Food"],
    entry: "paid",
    registration: "ticket",
    mode: "offline",
    familyFriendly: true,
    studentFriendly: true,
    ageLimit: "All ages",
    timeSlot: "Afternoon",
  },
  {
    title: "KTN 10K City Run",
    category: "Sports",
    eventType: "Fun Run",
    tagline: "10 kilometres through the city of temples",
    description:
      "A chip-timed 10K past some of Kathmandu's oldest squares, open to runners and walkers. Entry covers a race kit, medal, hydration stations and a post-run breakfast at Dasharath Rangasala.",
    banner: IMG("photo-1452626038306-9aae5e071dd3"),
    gallery: GSPORT,
    venue: "Dasharath Rangasala",
    city: "Kathmandu",
    country: "Nepal",
    date: "2026-10-18",
    price: 800,
    capacity: 2500,
    seatsLeft: 920,
    rating: 4.7,
    org: "org-5",
    featured: true,
    tags: ["Running", "10K", "Morning"],
    facilities: ["Parking", "Food", "Certificate"],
    entry: "paid",
    registration: "ticket",
    mode: "offline",
    familyFriendly: true,
    studentFriendly: true,
    ageLimit: "All ages",
    timeSlot: "Morning",
  },
  {
    title: "Valley Volleyball Invitational",
    category: "Sports",
    eventType: "Volleyball Tournament",
    tagline: "Men's and women's teams, county rules",
    description:
      "A weekend volleyball invitational at the National Sports Council with men's, women's and mixed categories. Spectator entry is free; participating teams register a small co-payment that goes towards referees and prize medals.",
    banner: IMG("photo-1546519638-68e109498ffc"),
    gallery: GSPORT,
    venue: "National Sports Council, Kupondole",
    city: "Lalitpur",
    country: "Nepal",
    date: "2026-11-07",
    price: 300,
    capacity: 500,
    seatsLeft: 260,
    rating: 4.4,
    org: "org-6",
    tags: ["Volleyball", "Tournament"],
    facilities: ["Parking", "Food"],
    entry: "paid",
    registration: "ticket",
    mode: "offline",
    familyFriendly: false,
    studentFriendly: true,
    ageLimit: "13+",
    timeSlot: "Afternoon",
  },
  {
    title: "Full Moon Charity Cycle Ride",
    category: "Sports",
    eventType: "Cycling Event",
    tagline: "Night ride for monsoon relief funds",
    description:
      "A relaxed evening road ride from Ratna Park out past the ring road and back under the full moon. Registration is a donation that funds school supplies for flood-affected districts.",
    banner: IMG("photo-1476480862126-209bfaa8edc8"),
    gallery: GSPORT,
    venue: "Ratna Park",
    city: "Kathmandu",
    country: "Nepal",
    date: "2026-11-01",
    price: 500,
    capacity: 400,
    seatsLeft: 150,
    rating: 4.6,
    org: "org-5",
    tags: ["Cycling", "Charity", "Night"],
    facilities: ["Parking", "Food"],
    entry: "paid",
    registration: "ticket",
    mode: "offline",
    familyFriendly: true,
    studentFriendly: true,
    ageLimit: "All ages",
    timeSlot: "Evening",
  },

  // ──────────────────── FITNESS ──────────────────────────
  {
    title: "Kathmandu Functional Fitness Challenge",
    category: "Fitness",
    eventType: "HYROX-Style Competition",
    tagline: "Run, carry, jump - a hybrid fitness test",
    description:
      "A HYROX-style hybrid competition combining running laps with functional stations - sled push-pull, burpee penalty, farmer carries and wall balls. Open as a sample local event (not affiliated with official HYROX) offering beginner and elite heat categories.",
    banner: IMG("photo-1517836357463-d25dfeac3438"),
    gallery: GFIT,
    venue: "TU Covered Hall, Kirtipur",
    city: "Kathmandu",
    country: "Nepal",
    date: "2026-11-15",
    price: 1500,
    capacity: 300,
    seatsLeft: 96,
    rating: 4.7,
    org: "org-7",
    featured: true,
    tags: ["Hybrid", "Competition", "Strength"],
    facilities: ["Parking", "Food", "WiFi"],
    entry: "paid",
    registration: "ticket",
    mode: "offline",
    familyFriendly: false,
    studentFriendly: true,
    ageLimit: "16+",
    timeSlot: "Morning",
  },
  {
    title: "Nepal Hybrid Fitness Challenge",
    category: "Fitness",
    eventType: "HYROX-Style Competition",
    tagline: "Lakeside hybrid fitness showdown",
    description:
      "Pokhara's version of the hybrid fitness circuit - 1.5km run laps between ski-erg style and sandbag stations along the airport road. Podiums for scaled and elite divisions, with a mixed-species relay option for teams.",
    banner: IMG("photo-1544367567-0f2fcb009e0b"),
    gallery: GFIT,
    venue: "Pokhara Stadium Annex",
    city: "Pokhara",
    country: "Nepal",
    date: "2026-12-06",
    price: 1200,
    capacity: 250,
    seatsLeft: 88,
    rating: 4.6,
    org: "org-7",
    tags: ["Hybrid", "Relay", "Lakeside"],
    facilities: ["Parking", "Food"],
    entry: "paid",
    registration: "ticket",
    mode: "offline",
    familyFriendly: false,
    studentFriendly: true,
    ageLimit: "18+",
    timeSlot: "Morning",
  },
  {
    title: "Free Community 5K: Run for Health",
    category: "Fitness",
    eventType: "Fun Run",
    tagline: "No timing chips, no pressure, just move",
    description:
      "A monthly free community 5K around the Garden of Dreams loop, organised with campus running clubs. Register to get a start time and a wristband - runners of every pace are welcome, from walkers to sprinters.",
    banner: IMG("photo-1506126613408-eca07ce68773"),
    gallery: GFIT,
    venue: "Garden of Dreams, Lazimpat",
    city: "Kathmandu",
    country: "Nepal",
    date: "2026-10-11",
    price: 0,
    capacity: 800,
    seatsLeft: 420,
    rating: 4.6,
    org: "org-5",
    trending: true,
    tags: ["Community", "Free", "Wellness"],
    facilities: ["WiFi"],
    entry: "free",
    registration: "registration",
    mode: "offline",
    familyFriendly: true,
    studentFriendly: true,
    ageLimit: "All ages",
    timeSlot: "Morning",
  },
  {
    title: "DJ Zumba Cardio Night",
    category: "Fitness",
    eventType: "Zumba",
    tagline: "Dance-fitness with a live DJ",
    description:
      "A high-energy, judgement-free Zumba night at Moksh Lounge with a live DJ and certified instructors. Bring water and comfortable shoes - the dance floor stays packed for two hours.",
    banner: IMG("photo-1506126613408-eca07ce68773"),
    gallery: GFIT,
    venue: "Moksh Lounge, Lazimpat",
    city: "Kathmandu",
    country: "Nepal",
    date: "2026-10-23",
    price: 300,
    capacity: 200,
    seatsLeft: 64,
    rating: 4.5,
    org: "org-7",
    tags: ["Zumba", "Cardio", "DJ"],
    facilities: ["Food", "WiFi"],
    entry: "paid",
    registration: "ticket",
    mode: "offline",
    familyFriendly: true,
    studentFriendly: true,
    ageLimit: "All ages",
    timeSlot: "Evening",
  },
  {
    title: "Sarangkot Sunrise Hike & Stretch",
    category: "Fitness",
    eventType: "Hike",
    tagline: "Dawn over Annapurna, then guided mobility",
    description:
      "A guided sunrise hike up Sarangkot from Lakeside followed by a group mobility and stretch session at the summit viewpoint. Moderate trail, perfect for first-time hikers.",
    banner: IMG("photo-1544367567-0f2fcb009e0b"),
    gallery: GFIT,
    venue: "Sarangkot Trailhead, Lakeside",
    city: "Pokhara",
    country: "Nepal",
    date: "2026-11-08",
    price: 500,
    capacity: 120,
    seatsLeft: 36,
    rating: 4.8,
    org: "org-10",
    tags: ["Hike", "Sunrise", "Wellness"],
    facilities: ["Food", "Certificate"],
    entry: "paid",
    registration: "ticket",
    mode: "offline",
    familyFriendly: true,
    studentFriendly: true,
    ageLimit: "All ages",
    timeSlot: "Morning",
  },

  // ──────────────────── GAMING ───────────────────────────
  {
    title: "Valorant: KTM College Cup",
    category: "Gaming",
    eventType: "Esports Tournament",
    tagline: "LAN brackets, Rs. 25,000 prize pool",
    description:
      "A 32-team Valorant LAN at Netgamez with college squads fighting through Swiss rounds into a Saturday bracket. Entry is Rs. 400 per player (5 per team) with a Rs. 25,000 prize pool shared between the top four.",
    banner: IMG("photo-1542751371-adc38448a05e"),
    gallery: GGAME,
    venue: "Netgamez, Baneshwor",
    city: "Kathmandu",
    country: "Nepal",
    date: "2026-10-25",
    price: 400,
    capacity: 120,
    seatsLeft: 44,
    rating: 4.6,
    org: "org-4",
    trending: true,
    tags: ["Valorant", "LAN", "College"],
    facilities: ["WiFi", "Food"],
    entry: "paid",
    registration: "ticket",
    mode: "offline",
    familyFriendly: false,
    studentFriendly: true,
    ageLimit: "16+",
    timeSlot: "Afternoon",
  },
  {
    title: "PUBG Mobile Nepal Open (Online)",
    category: "Gaming",
    eventType: "Online Tournament",
    tagline: "Squad up - Rs. 50,000 prize pool",
    description:
      "Nepal's biggest open online PUBG Mobile tournament. Register a 4-man squad for the online qualifiers; top 20 squads move to the grand finals streamed live with a Rs. 50,000 prize pool.",
    banner: IMG("photo-1511512578047-dfb367046420"),
    gallery: GGAME,
    venue: "Discord + YouTube Live",
    city: "Kathmandu",
    country: "Nepal",
    date: "2026-11-07",
    price: 200,
    capacity: 512,
    seatsLeft: 180,
    rating: 4.5,
    org: "org-4",
    tags: ["PUBG", "Mobile", "Online"],
    facilities: ["WiFi"],
    entry: "paid",
    registration: "ticket",
    mode: "online",
    familyFriendly: false,
    studentFriendly: true,
    ageLimit: "13+",
    timeSlot: "Evening",
  },
  {
    title: "EA FC 26 Kathmandu Challenge",
    category: "Gaming",
    eventType: "Esports Tournament",
    tagline: "1v1 football gaming on the big screens",
    description:
      "A single-elimination EA FC 26 challenge on Durbarmarg's biggest screens. Controller players and keyboard players are both welcome; the winner takes home a Rs. 10,000 prize plus a spot at the winter esports festival.",
    banner: IMG("photo-1542751371-adc38448a05e"),
    gallery: GGAME,
    venue: "Game Zone, Durbarmarg",
    city: "Kathmandu",
    country: "Nepal",
    date: "2026-11-14",
    price: 300,
    capacity: 96,
    seatsLeft: 38,
    rating: 4.4,
    org: "org-4",
    tags: ["EA FC", "1v1", "Arcade"],
    facilities: ["WiFi", "Food"],
    entry: "paid",
    registration: "ticket",
    mode: "offline",
    familyFriendly: false,
    studentFriendly: true,
    ageLimit: "13+",
    timeSlot: "Afternoon",
  },
  {
    title: "Free Fire Community Cup (Online)",
    category: "Gaming",
    eventType: "Online Tournament",
    tagline: "Free entry, Rs. 10,000 prize",
    description:
      "A free-to-enter Free Fire squads tournament for the community, with matchmaking rooms hosted on Discord and the final streamed live. Great first tournament for solo and duo players looking to test themselves.",
    banner: IMG("photo-1592155931584-901ac15763e3"),
    gallery: GGAME,
    venue: "Discord + YouTube Live",
    city: "Kathmandu",
    country: "Nepal",
    date: "2026-11-21",
    price: 0,
    capacity: 1024,
    seatsLeft: 640,
    rating: 4.5,
    org: "org-4",
    trending: true,
    tags: ["Free Fire", "Mobile", "Free to enter"],
    facilities: ["WiFi"],
    entry: "free",
    registration: "registration",
    mode: "online",
    familyFriendly: false,
    studentFriendly: true,
    ageLimit: "13+",
    timeSlot: "Evening",
  },
  {
    title: "Nepal Esports Festival: League Finals",
    category: "Gaming",
    eventType: "LAN Event",
    tagline: "Finals weekend across five titles",
    description:
      "The season finals of Nepal's community league - Valorant, PUBG Mobile, EA FC, Mobile Legends and Tekken all close out on the Himalaya Pavilion stage. Entry covers all-day finals viewing plus open-play LAN zones.",
    banner: IMG("photo-1511512578047-dfb367046420"),
    gallery: GGAME,
    venue: "Himalaya Pavilion, Exhibition Road",
    city: "Kathmandu",
    country: "Nepal",
    date: "2026-12-20",
    price: 500,
    capacity: 800,
    seatsLeft: 340,
    rating: 4.7,
    org: "org-4",
    featured: true,
    tags: ["Finals", "LAN", "Esports"],
    facilities: ["WiFi", "Food", "Parking"],
    entry: "paid",
    registration: "ticket",
    mode: "offline",
    familyFriendly: false,
    studentFriendly: true,
    ageLimit: "16+",
    timeSlot: "Evening",
  },

  // ──────────────────── FESTIVAL ─────────────────────────
  {
    title: "Teej Celebration 2083: Haritalika Night",
    category: "Festival",
    eventType: "Cultural Program",
    tagline: "Dance, dals and darvesh to welcome Teej",
    description:
      "A community Teej evening at Tushita Hall with traditional dar khane songs, a dance competition for women's groups and a full Nepali dinner. Red suit and tika welcome gates open at 5pm.",
    banner: IMG("photo-1514525253161-7a46d19cd819"),
    gallery: GFEST,
    venue: "Tushita Hall, Naxal",
    city: "Kathmandu",
    country: "Nepal",
    date: "2026-09-19",
    price: 200,
    capacity: 500,
    seatsLeft: 140,
    rating: 4.7,
    org: "org-8",
    trending: true,
    tags: ["Teej", "Women", "Community"],
    facilities: ["Parking", "Food"],
    entry: "paid",
    registration: "ticket",
    mode: "offline",
    familyFriendly: true,
    studentFriendly: true,
    ageLimit: "All ages",
    timeSlot: "Evening",
  },
  {
    title: "Indra Jatra Cultural Evening 2083",
    category: "Festival",
    eventType: "Cultural Program",
    tagline: "Chariots, masks and music at Durbar Square",
    description:
      "A free community evening at Hanuman Dhoka celebrating Indra Jatra - the raising of the lingo pole, Lakhe mask dances and classical ensembles playing until late. Families welcome; bring your own mat or stand on the steps.",
    banner: "/indra.jpg",
    gallery: GFEST,
    venue: "Hanuman Dhoka Durbar Square",
    city: "Kathmandu",
    country: "Nepal",
    date: "2026-09-22",
    price: 0,
    capacity: 3000,
    seatsLeft: 1500,
    rating: 4.8,
    org: "org-8",
    featured: true,
    tags: ["Indra Jatra", "Heritage", "Family"],
    facilities: ["Food"],
    entry: "free",
    registration: "registration",
    mode: "offline",
    familyFriendly: true,
    studentFriendly: true,
    ageLimit: "All ages",
    timeSlot: "Evening",
  },
  {
    title: "Constitution Day Cultural Program",
    category: "Festival",
    eventType: "Cultural Program",
    tagline: "Folk performances to mark Day of the Constitution",
    description:
      "The Nepal Academy opens its doors for a free afternoon of folk dance, patriotic recitals and cultural troupes from across the provinces to mark Nepal's Constitution Day.",
    banner: "/constitution.jpg",
    gallery: GFEST,
    venue: "Nepal Academy, Kirtipur Road",
    city: "Kathmandu",
    country: "Nepal",
    date: "2026-09-19",
    price: 0,
    capacity: 1000,
    seatsLeft: 520,
    rating: 4.5,
    org: "org-8",
    tags: ["Constitution Day", "Folk", "Free"],
    facilities: ["Parking", "Food"],
    entry: "free",
    registration: "registration",
    mode: "offline",
    familyFriendly: true,
    studentFriendly: true,
    ageLimit: "All ages",
    timeSlot: "Morning",
  },
  {
    title: "Dashain Music & Food Festival",
    category: "Festival",
    eventType: "Concert",
    tagline: "Flying chyangra swings and live headliners",
    description:
      "A grand Dashain celebration at Bhrikutimandap with live concerts, khasi and chipsa stalls, a children's panda chyangra swing corner and a mela midway. Entry includes access to three stages.",
    banner: IMG("photo-1555939594-58d7cb561ad1"),
    gallery: GFEST,
    venue: "Bhrikutimandap Grounds",
    city: "Kathmandu",
    country: "Nepal",
    date: "2026-10-16",
    price: 500,
    capacity: 5000,
    seatsLeft: 1900,
    rating: 4.7,
    org: "org-1",
    featured: true,
    tags: ["Dashain", "Concert", "Mela"],
    facilities: ["Parking", "Food", "WiFi"],
    entry: "paid",
    registration: "ticket",
    mode: "offline",
    familyFriendly: true,
    studentFriendly: true,
    ageLimit: "All ages",
    timeSlot: "Evening",
  },
  {
    title: "Dashain Fair 2083 at Bhaktapur",
    category: "Festival",
    eventType: "Community Festival",
    tagline: "Traditional swings, pottery and handicrafts",
    description:
      "A free Dashain fair in the heritage city featuring traditional ping swings, pottery workshops, handicraft bazaars and a kids' corner. Community performances run through the afternoon.",
    banner: IMG("photo-1533174072545-7a4b6ad7a6c3"),
    gallery: GFEST,
    venue: "Bhaktapur Durbar Square",
    city: "Bhaktapur",
    country: "Nepal",
    date: "2026-10-22",
    price: 0,
    capacity: 4000,
    seatsLeft: 2100,
    rating: 4.6,
    org: "org-8",
    trending: true,
    tags: ["Dashain", "Family", "Crafts"],
    facilities: ["Parking", "Food"],
    entry: "free",
    registration: "registration",
    mode: "offline",
    familyFriendly: true,
    studentFriendly: true,
    ageLimit: "All ages",
    timeSlot: "Afternoon",
  },
  {
    title: "Tihar Deusi-Bhailo Night",
    category: "Festival",
    eventType: "Cultural Celebration",
    tagline: "Deusi-Bhailo groups, diyos and marigolds",
    description:
      "Patan Durbar Square glows with rows of diyos and marigold for a community Deusi-Bhailo night. Register a team or just come to cheer; cash prizes go to the best cultural group performances.",
    banner: "/tihar.jpg",
    gallery: GFEST,
    venue: "Patan Durbar Square",
    city: "Lalitpur",
    country: "Nepal",
    date: "2026-11-05",
    price: 300,
    capacity: 1500,
    seatsLeft: 620,
    rating: 4.7,
    org: "org-8",
    tags: ["Tihar", "Deusi-Bhailo", "Lights"],
    facilities: ["Parking", "Food"],
    entry: "paid",
    registration: "ticket",
    mode: "offline",
    familyFriendly: true,
    studentFriendly: true,
    ageLimit: "All ages",
    timeSlot: "Evening",
  },
  {
    title: "Chhath Mahaparva at Bagmati",
    category: "Festival",
    eventType: "Religious Program",
    tagline: "Sunrise arugha by the sacred river",
    description:
      "Community-organised Chhath celebration at the Bagmati river ghats, with vendors for thekua, sugarcane and traditional offerings. Volunteers guide first-timers through the morning arugha.",
    banner: IMG("photo-1514525253161-7a46d19cd819"),
    gallery: GFEST,
    venue: "Bagmati River Ghat, Sundarijal",
    city: "Kathmandu",
    country: "Nepal",
    date: "2026-11-16",
    price: 0,
    capacity: 2000,
    seatsLeft: 1100,
    rating: 4.6,
    org: "org-8",
    tags: ["Chhath", "Religious", "Community"],
    facilities: ["Parking", "Food"],
    entry: "free",
    registration: "registration",
    mode: "offline",
    familyFriendly: true,
    studentFriendly: true,
    ageLimit: "All ages",
    timeSlot: "Morning",
  },
  {
    title: "Tamu Lhosar Celebration 2083",
    category: "Festival",
    eventType: "Cultural Program",
    tagline: "Gurung new year with songs and swings",
    description:
      "Community celebration of Tamu Lhosar at Tundikhel featuring Gurung folk dances, the traditional lingo dance, family swings and a cultural exhibition. All are welcome to join the circle.",
    banner: IMG("photo-1533174072545-7a4b6ad7a6c3"),
    gallery: GFEST,
    venue: "Tundikhel",
    city: "Kathmandu",
    country: "Nepal",
    date: "2026-12-15",
    price: 0,
    capacity: 1500,
    seatsLeft: 580,
    rating: 4.7,
    org: "org-8",
    tags: ["Tamu Lhosar", "Gurung", "Community"],
    facilities: ["Parking", "Food"],
    entry: "free",
    registration: "registration",
    mode: "offline",
    familyFriendly: true,
    studentFriendly: true,
    ageLimit: "All ages",
    timeSlot: "Afternoon",
  },
  {
    title: "Christmas Market & Carol Night",
    category: "Festival",
    eventType: "Celebration",
    tagline: "Stalls, carols and hot chocolate",
    description:
      "Hotel Shangri-La's lawns turn into a holiday market with crafts, food trucks, children's activities and open-air carol groups. Paid entry includes a warm drink token for the evening.",
    banner: "/christmas.jpg",
    gallery: GFEST,
    venue: "Hotel Shangri-La Lawns",
    city: "Kathmandu",
    country: "Nepal",
    date: "2026-12-25",
    price: 300,
    capacity: 800,
    seatsLeft: 260,
    rating: 4.5,
    org: "org-2",
    tags: ["Christmas", "Market", "Family"],
    facilities: ["Parking", "Food"],
    entry: "paid",
    registration: "ticket",
    mode: "offline",
    familyFriendly: true,
    studentFriendly: true,
    ageLimit: "All ages",
    timeSlot: "Evening",
  },
  {
    title: "New Year Countdown 2027 Kathmandu",
    category: "Festival",
    eventType: "Countdown",
    tagline: "Bring in 2027 at Club 27",
    description:
      "An 18+ countdown party at Club 27 with a live local DJ lineup, midnight fireworks view and a welcome drink. Advance tickets are cheaper; tables book out early.",
    banner: IMG("photo-1470229722913-7c0e2dbbafd3"),
    gallery: GFEST,
    venue: "Club 27, Thamel",
    city: "Kathmandu",
    country: "Nepal",
    date: "2027-01-01",
    price: 1000,
    capacity: 250,
    seatsLeft: 40,
    rating: 4.4,
    org: "org-2",
    tags: ["New Year", "Countdown", "DJ"],
    facilities: ["Food", "WiFi"],
    entry: "paid",
    registration: "ticket",
    mode: "offline",
    familyFriendly: false,
    studentFriendly: false,
    ageLimit: "18+",
    timeSlot: "Evening",
  },

  // ──────────────── NEPALI CALENDAR (BS 2083 – 2084) ─────────────
  {
    title: "Maghe Sankranti Mela 2083",
    category: "Festival",
    eventType: "Community Fair",
    tagline: "Til ko laddu, chaku and swings for the winter solstice",
    description:
      "A community Mela at Tundikhel welcoming Maghe Sankranti — the day the sun enters Makar and the colder months begin to turn. Expect til ko laddu, chaku, ghee and tarul stalls, traditional ping and chyangra swings, and Magar and Tharu cultural troupes performing through the morning.",
    banner: IMG("photo-1555939594-58d7cb561ad1"),
    gallery: GFEST,
    venue: "Tundikhel",
    city: "Kathmandu",
    country: "Nepal",
    date: "2027-01-14",
    price: 0,
    capacity: 4000,
    seatsLeft: 2200,
    rating: 4.6,
    org: "org-8",
    trending: true,
    tags: ["Maghe Sankranti", "Winter", "Community"],
    facilities: ["Parking", "Food"],
    entry: "free",
    registration: "registration",
    mode: "offline",
    familyFriendly: true,
    studentFriendly: true,
    ageLimit: "All ages",
    timeSlot: "Morning",
  },
  {
    title: "Maha Shivaratri at Pashupatinath",
    category: "Festival",
    eventType: "Religious Program",
    tagline: "An all-night vigil of bhajan, diyo and devotion",
    description:
      "Pashupatinath fills with pilgrims, sadhus and thousands of oil lamps for Maha Shivaratri, the great night of Lord Shiva. Community groups run bhajan sessions and free khichadi along the ghats, while volunteers guide first-time visitors through the temple grounds. Entry to the temple area is free for all.",
    banner: IMG("photo-1519671482749-fd09be7ccebf"),
    gallery: GFEST,
    venue: "Pashupatinath Temple, Gaushala",
    city: "Kathmandu",
    country: "Nepal",
    date: "2027-03-06",
    price: 0,
    capacity: 15000,
    seatsLeft: 9000,
    rating: 4.8,
    org: "org-8",
    trending: true,
    tags: ["Shivaratri", "Religious", "Heritage"],
    facilities: ["Parking", "Food"],
    entry: "free",
    registration: "registration",
    mode: "offline",
    familyFriendly: true,
    studentFriendly: true,
    ageLimit: "All ages",
    timeSlot: "Evening",
  },
  {
    title: "Fagu Purnima Colour & Music Fest 2083",
    category: "Music",
    eventType: "Music Festival",
    tagline: "Holi colours, live bands and DJs to welcome spring",
    description:
      "An open-air Fagu Purnima celebration with live bands, a DJ stage and mountains of abir colour. Ticket includes a colour packet and entry to all stages; student tickets are kept low so campuses can celebrate the festival together. Food stalls and a water-proof bag counter on site.",
    banner: IMG("photo-1533174072545-7a4b6ad7a6c3"),
    gallery: GMUSIC,
    venue: "Bhrikutimandap Grounds",
    city: "Kathmandu",
    country: "Nepal",
    date: "2027-03-22",
    price: 800,
    capacity: 4000,
    seatsLeft: 2600,
    rating: 4.6,
    org: "org-1",
    featured: true,
    trending: true,
    tags: ["Holi", "Fagu Purnima", "Live Music"],
    facilities: ["Parking", "Food", "WiFi"],
    entry: "paid",
    registration: "ticket",
    mode: "offline",
    familyFriendly: true,
    studentFriendly: true,
    ageLimit: "All ages",
    timeSlot: "Afternoon",
  },
  {
    title: "Nepali New Year 10K Run 2084",
    category: "Sports",
    eventType: "Fun Run",
    tagline: "Start the new year on your feet at sunrise",
    description:
      "A chip-timed 10K and 5K through the city at dawn to welcome Nepali New Year 2084. Entry includes a race tee, finisher medal, hydration points and a traditional baisakh breakfast at Dasharath Rangasala. Walkers and first-time runners are welcome.",
    banner: IMG("photo-1452626038306-9aae5e071dd3"),
    gallery: GSPORT,
    venue: "Dasharath Rangasala",
    city: "Kathmandu",
    country: "Nepal",
    date: "2027-04-14",
    price: 700,
    capacity: 2000,
    seatsLeft: 1200,
    rating: 4.5,
    org: "org-5",
    tags: ["New Year", "10K", "Morning"],
    facilities: ["Parking", "Food", "Certificate"],
    entry: "paid",
    registration: "ticket",
    mode: "offline",
    familyFriendly: true,
    studentFriendly: true,
    ageLimit: "All ages",
    timeSlot: "Morning",
  },
  {
    title: "Nepali New Year 2084: Baisakh Street Festival",
    category: "Festival",
    eventType: "Street Festival",
    tagline: "Roadside music, food and greetings for Nawa Barsha",
    description:
      "Durbar Marg shuts to traffic for a street party welcoming Nepali New Year 2084. Live bands, Newari and Thakali food stalls, face painting for kids and a countdown at the stroke of the new year. A family-friendly way to say Nawa Barsha ko shubhakamana.",
    banner: IMG("photo-1519671482749-fd09be7ccebf"),
    gallery: GFEST,
    venue: "Durbar Marg",
    city: "Kathmandu",
    country: "Nepal",
    date: "2027-04-14",
    price: 500,
    capacity: 6000,
    seatsLeft: 3400,
    rating: 4.7,
    org: "org-2",
    featured: true,
    tags: ["Nepali New Year", "Baisakh", "Street Party"],
    facilities: ["Food", "WiFi"],
    entry: "paid",
    registration: "ticket",
    mode: "offline",
    familyFriendly: true,
    studentFriendly: true,
    ageLimit: "All ages",
    timeSlot: "Evening",
  },
  {
    title: "Bisket Jatra 2084: Bhaktapur Chariot Festival",
    category: "Festival",
    eventType: "Cultural Program",
    tagline: "Towering chariots and a midnight tug-of-war",
    description:
      "Bhaktapur's nine-day Bisket Jatra marks Nepali New Year with the towering chariots of Bhairava and Bhadrakali, the tongue-piercing ritual at Yosi Khel and a midnight tug-of-war that tradition says decides the year's fortune. Free to watch across the old city — bring a camera and comfortable shoes.",
    banner: IMG("photo-1533174072545-7a4b6ad7a6c3"),
    gallery: GFEST,
    venue: "Bhaktapur Durbar Square",
    city: "Bhaktapur",
    country: "Nepal",
    date: "2027-04-15",
    price: 0,
    capacity: 5000,
    seatsLeft: 3200,
    rating: 4.8,
    org: "org-8",
    featured: true,
    trending: true,
    tags: ["Bisket Jatra", "Bhaktapur", "New Year"],
    facilities: ["Parking", "Food"],
    entry: "free",
    registration: "registration",
    mode: "offline",
    familyFriendly: true,
    studentFriendly: true,
    ageLimit: "All ages",
    timeSlot: "Afternoon",
  },
  {
    title: "Gai Jatra 2084: Saparu Procession",
    category: "Festival",
    eventType: "Cultural Program",
    tagline: "Cow processions, satire and street theatre",
    description:
      "Gai Jatra, the festival of cows, fills the old city with processions honouring those lost in the past year. Expect satirical street theatre, children dressed as cows, and the Newar community's famous humour parade winding from Ason to Hanuman Dhoka. Free for everyone to watch and join.",
    banner: IMG("photo-1514525253161-7a46d19cd819"),
    gallery: GFEST,
    venue: "Ason to Hanuman Dhoka",
    city: "Kathmandu",
    country: "Nepal",
    date: "2027-08-10",
    price: 0,
    capacity: 4000,
    seatsLeft: 2100,
    rating: 4.7,
    org: "org-8",
    tags: ["Gai Jatra", "Saparu", "Newar"],
    facilities: ["Food"],
    entry: "free",
    registration: "registration",
    mode: "offline",
    familyFriendly: true,
    studentFriendly: true,
    ageLimit: "All ages",
    timeSlot: "Afternoon",
  },
  {
    title: "Bipul Chettri: Wildfire Live in Kathmandu",
    category: "Music",
    eventType: "Concert",
    tagline: "The Darjeeling storyteller returns with a full live band",
    description:
      "Bipul Chettri brings his mountain folk and Nepali-language storytelling back to Kathmandu with a full live band. Expect 'Asaar', 'Wildfire', 'Mriga Trishna' and 'Satighat' alongside newer material, cinematic lights and a meet-and-greet for VIP ticket holders.",
    banner: "/bipul chettri.jpg",
    gallery: GMUSIC,
    venue: "Hyatt Regency Ballroom, Boudha",
    city: "Kathmandu",
    country: "Nepal",
    date: "2026-12-12",
    price: 1800,
    capacity: 2500,
    seatsLeft: 1500,
    rating: 4.9,
    org: "org-1",
    featured: true,
    trending: true,
    tags: ["Live", "Folk", "Darjeeling"],
    facilities: ["Parking", "Food", "WiFi"],
    entry: "paid",
    registration: "ticket",
    mode: "offline",
    familyFriendly: true,
    studentFriendly: true,
    ageLimit: "All ages",
    timeSlot: "Evening",
  },
  {
    title: "Nepathya: Hami Nepali Live in Kathmandu",
    category: "Music",
    eventType: "Concert",
    tagline: "Amrit Gurung and the band take the biggest stage yet",
    description:
      "Nepathya returns to Kathmandu for a full-scale arena concert led by Amrit Gurung. Expect decades of folk-rock anthems — 'Bhedako Oon Jasto', 'Rato Ra Chandra Surya' and 'Talco Khet' — backed by a string section, a full light show and a proud 'Hami Nepali' finale.",
    banner: "/nepathya.jpg",
    gallery: GMUSIC,
    venue: "Dasharath Rangasala",
    city: "Kathmandu",
    country: "Nepal",
    date: "2026-11-28",
    price: 1500,
    capacity: 8000,
    seatsLeft: 4200,
    rating: 4.9,
    org: "org-1",
    featured: true,
    trending: true,
    tags: ["Live", "Folk-rock", "Hami Nepali"],
    facilities: ["Parking", "Food", "WiFi"],
    entry: "paid",
    registration: "ticket",
    mode: "offline",
    familyFriendly: true,
    studentFriendly: true,
    ageLimit: "All ages",
    timeSlot: "Evening",
  },
];

function slugify(s: string) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function buildTickets(seed: Seed): TicketTier[] {
  if (seed.tickets) return seed.tickets;
  return seed.entry === "free"
    ? freeTiers(seed.capacity)
    : tiersForCategory(seed.category, seed.price, seed.capacity);
}

export const EVENTS: EventItem[] = SEEDS.map((s, i) => {
  const end = new Date(s.date);
  end.setDate(end.getDate() + (s.capacity > 3000 ? 2 : 1));
  return {
    id: `evt-${i + 1}`,
    slug: slugify(s.title),
    title: s.title,
    category: s.category,
    eventType: s.eventType,
    tagline: s.tagline,
    description: s.description,
    banner: s.banner,
    gallery: s.gallery,
    venue: s.venue,
    city: s.city,
    country: s.country,
    mapLink: `https://maps.google.com/?q=${encodeURIComponent(`${s.venue}, ${s.city}, Nepal`)}`,
    startDate: s.date,
    endDate: end.toISOString().slice(0, 10),
    startTime: s.timeSlot === "Morning" ? "07:00" : s.timeSlot === "Evening" ? "18:00" : "13:00",
    endTime: s.timeSlot === "Morning" ? "12:00" : s.timeSlot === "Evening" ? "22:00" : "17:00",
    capacity: s.capacity,
    seatsLeft: s.seatsLeft,
    rating: s.rating,
    reviewCount: 40 + i * 17,
    featured: !!s.featured,
    trending: !!s.trending,
    tags: s.tags,
    facilities: s.facilities,
    price: s.price,
    entry: s.entry,
    registration: s.registration,
    mode: s.mode,
    familyFriendly: s.familyFriendly,
    studentFriendly: s.studentFriendly,
    ageLimit: s.ageLimit,
    timeSlot: s.timeSlot,
    agenda: AGENDA,
    tickets: buildTickets(s),
    organizerId: s.org,
    reviews: reviews(i),
  };
});

export const getEvent = (id: string) => EVENTS.find((e) => e.id === id || e.slug === id);
export const getOrganizer = (id: string) => ORGANIZERS.find((o) => o.id === id)!;
export const minPrice = (e: EventItem) => (e.entry === "free" ? 0 : e.price);
export const isFree = (e: EventItem) => e.entry === "free";

export const isUpcoming = (e: EventItem, days = 14) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const start = new Date(`${e.startDate}T00:00:00`);
  const diff = (start.getTime() - today.getTime()) / (1000 * 60 * 60 * 24);
  return diff >= 0 && diff <= days;
};

export const COUPONS: Record<string, number> = {
  EVENTSANSAR10: 0.1,
  STUDENT20: 0.2,
  WELCOME5: 0.05,
  TEEJ10: 0.1,
};

export const TESTIMONIALS = [
  {
    name: "Anisha Gurung",
    role: "Community Lead, Pokhara",
    avatar: IMG("photo-1573497019940-1c28c88b4f3e", 120),
    quote:
      "We listed our sunrise hike in under five minutes and sold out before the weekend. Attendees paid online and walked straight to the trailhead.",
  },
  {
    name: "Rajan KC",
    role: "Student, Kathmandu",
    avatar: IMG("photo-1506794778202-cad84cf45f1d", 120),
    quote:
      "Found the Sajjan show, grabbed a student ticket at half price, and had the QR in my wallet before my chiya got cold.",
  },
  {
    name: "Sabina Lama",
    role: "Organizer, Lalitpur",
    avatar: IMG("photo-1487412720507-e7ab37603c6f", 120),
    quote:
      "Our Deusi-Bhailo night used EventSansar for free registration. Over 400 groups signed up with zero paperwork.",
  },
];

export const STATS = [
  { label: "Events hosted", value: "7,000+" },
  { label: "Tickets delivered", value: "500K" },
  { label: "Cities covered", value: "20" },
  { label: "Organizer rating", value: "4.8/5" },
];

export const formatMoney = (n: number) =>
  n.toLocaleString("en-US", { style: "currency", currency: "NPR", maximumFractionDigits: 0 });

export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

export const formatDateLong = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
