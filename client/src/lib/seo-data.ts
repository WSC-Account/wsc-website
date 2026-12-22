/**
 * Centralized SEO metadata for all pages.
 * Each entry maps to a route and provides title, description, and path.
 */
export const SEO = {
  home: {
    title: "Woodinville Sports Campus",
    description:
      "Woodinville Sports Club is a 67-acre campus for tennis, golf, pickleball, gym, APL training, camps, events, and family programs in Woodinville, WA.",
    path: "/",
  },
  newHere: {
    title: "New Here? Your First Visit",
    description:
      "New to Woodinville Sports Club? Choose a sport for a child or adult and see where to start, what it costs, what to bring and where to check in.",
    path: "/new-here",
  },
  tennis: {
    title: "Tennis Programs & Courts",
    description:
      "Book 8 indoor tennis courts and 1 outdoor court, Tier 1 junior training, adult classes, private lessons, USTA teams, and CourtReserve access at WSC.",
    path: "/tennis",
  },
  adultTennis: {
    title: "Adult Tennis Classes & Matchplay in Woodinville",
    description: "Find adult tennis at WSC: beginner lessons, doubles clinics, live-ball classes, UTR matchplay, and team tennis. Explore classes and get help finding your level.",
    path: "/tennis/adult",
  },
  kidsTennis: {
    title: "Kids' Tennis Lessons at Tier 1 in Woodinville",
    description:
      "Tier 1 tennis lessons for kids ages 3 and up at Woodinville Sports Club. See class levels, days and what to bring. No experience or evaluation needed.",
    path: "/tennis/kids",
  },
  summerTennis: {
    title: "Summer Tennis Tournaments",
    description:
      "Explore summer tennis at WSC and check the session calendar for current programs and upcoming dates.",
    path: "/tennis/summer-tennis",
  },
  golf: {
    title: "WSC Golf Training Grounds",
    description:
      "Practice all day at WSC Golf Training Grounds in Woodinville with public driving range access, putting grounds, chipping areas, turf putting green, and lessons.",
    path: "/golf",
  },
  drivingRange: {
    title: "Driving Range & Golf Training Grounds",
    description:
      "Visit WSC's public Woodinville driving range with 75 total bays, covered Toptracer bays, grass bays for natural practice, short-game practice, pricing, and directions.",
    path: "/golf/driving-range",
  },
  golfTournaments: {
    title: "Golf Tournaments & Junior Pathways",
    description:
      "Plan WSC and Tier 1 Golf tournament pathways with competitive youth events, local junior qualifiers, and recreational golf tournament ideas.",
    path: "/golf/tournaments",
  },
  gym: {
    title: "Fitness Memberships & Gym Access",
    description:
      "Join WSC for clean, accessible fitness memberships with cardio, free weights, strength space, sauna, locker rooms, flexible hours, and personal training.",
    path: "/gym",
  },
  freeFitnessAssessment: {
    title: "Free Fitness Assessment in Woodinville",
    description:
      "Claim a free fitness assessment at Woodinville Sports Club. Establish a movement baseline, identify areas to improve, and get clearer direction for your training. Available for adults and kids.",
    path: "/free-fitness-assessment",
  },
  apl: {
    title: "Athletic Performance Lab",
    description:
      "Explore WSC Athletic Performance Lab training for youth and adult athletes, including strength, speed, personal training, team sessions, and expert coaches.",
    path: "/fitness",
  },
  pickleball: {
    title: "Pickleball Courts & Open Play",
    description:
      "Play indoor pickleball at The Dome with open play, private court rentals, DUPR ladders, tournaments, beginner classes, and member booking options.",
    path: "/pickleball",
  },
  summer: {
    title: "Summer Training & Camps",
    description:
      "Explore summer training at WSC and check the session calendar for current tennis and golf programs and upcoming dates.",
    path: "/summer",
  },
  membership: {
    title: "Membership Plans & Pricing",
    description:
      "Compare WSC membership plans for families, couples, individuals, court booking, range access, class registration, gym use, and golf simulator benefits.",
    path: "/membership",
  },
  sessions: {
    title: "Session Dates Calendar",
    description:
      "View WSC's published programming session dates, registration opening dates, auto-enroll dates, start dates, end dates, and blackout notes.",
    path: "/sessions",
  },
  events: {
    title: "Private Events & Venue Rentals",
    description:
      "Host private events at WSC in Woodinville Wine Country, including weddings, birthdays, corporate outings, family celebrations, sports parties and cabin rentals.",
    path: "/events",
  },
  careers: {
    title: "Careers at WSC Sports Campus",
    description:
      "Explore WSC careers in tennis, golf, fitness, operations, youth camps, events, front desk service, and athletic programming in Woodinville, WA.",
    path: "/careers",
  },
  memberCancellation: {
    title: "Membership Cancellation Request",
    description:
      "Submit a Woodinville Sports Club membership cancellation request with account details so the WSC team can review, confirm, and follow up with next steps.",
    path: "/member-request",
  },
  personalTraining: {
    title: "Personal Training at WSC",
    description:
      "Get matched with personal training at WSC for strength, mobility, form, accountability, and a fitness routine built around your goals.",
    path: "/personal-training",
    robots: "noindex, follow" as const,
  },
  personalTrainingRequest: {
    title: "Personal Training Request",
    description:
      "Request personal training at WSC and share your goals, availability, injury notes, preferred schedule, and training needs with the fitness team.",
    path: "/personal-training-interest-form",
  },
  golfLessons: {
    title: "Golf Lessons Inquiry Form",
    description:
      "Request a golf lesson or golf assessment at WSC and share your skill level, current experience, coaching goals, and preferred follow-up details.",
    path: "/golf-coaching",
  },
  newsletterSignup: {
    title: "WSC Newsletter Signup Form",
    description:
      "Sign up for Woodinville Sports Club email updates covering tennis, golf, APL fitness, pickleball, summer camps, events, member news, and club announcements.",
    path: "/newsletter-signup",
    robots: "noindex, follow",
  },
  blog: {
    title: "Blog & Resource Guides Hub",
    description:
      "Read Woodinville Sports Club resources for tennis, golf, fitness, summer camps, membership, court booking, and active families around the Eastside.",
    path: "/blog",
  },
  about: {
    title: "About WSC 67-Acre Campus",
    description:
      "Learn about WSC's 67-acre Woodinville campus and the multi-sport training ground for tennis, golf, athletic performance, camps, and community programs.",
    path: "/about",
  },
  contact: {
    title: "Contact, Hours & Directions",
    description:
      "Contact WSC at (425) 487-1090, find hours and directions, or visit 15327 140th Pl NE in Woodinville for tennis, golf, gym, and pickleball help.",
    path: "/contact",
  },
  proShop: {
    title: "Pro Shop Gear & Equipment",
    description:
      "Visit the WSC Pro Shop for tennis rackets, golf equipment, pickleball paddles, athletic apparel, accessories, expert staff, and stringing services.",
    path: "/pro-shop",
  },
  policies: {
    title: "Club Policies & Terms of Service",
    description:
      "Review WSC membership policies, facility rules, code of conduct, cancellation terms, guest policies, court booking guidelines, and member agreement details.",
    path: "/policies",
  },
  bookingPoliciesExpanded: {
    title: "Booking Policies Expanded",
    description:
      "Review WSC court booking policies for CourtReserve reservations, check-in, cancellation rules, guest access, court usage, scheduling limits, and fees.",
    path: "/policies/booking-policies-expanded",
  },
  membershipPoliciesExpanded: {
    title: "Membership Policies Expanded",
    description:
      "Review WSC membership policies covering agreement terms, recurring payments, cancellation notices, freezes, guest access, account use, conduct, and fees.",
    path: "/policies/membership-policies-expanded",
  },
  ustaPoliciesExpanded: {
    title: "USTA Team Policies & Captain Guide",
    description:
      "Review WSC USTA team policies covering captain requirements, member eligibility, warm-up court reservations, match timing, team fees, and cancellation rules.",
    path: "/policies/usta-policies-expanded",
  },
  cupsPoliciesExpanded: {
    title: "Seattle Area Cup Tennis Policies",
    description:
      "Review WSC Seattle Area Cup Tennis policies covering team access, captain duties, warm-up courts, match timing, fees, eligibility, and cancellation rules.",
    path: "/policies/cups-policies-expanded",
  },
  privacy: {
    title: "Privacy Policy & Data Use",
    description:
      "Woodinville Sports Club's privacy policy covering data collection, usage, cookies, and your rights. Learn how we protect your personal information.",
    path: "/privacy",
  },
  faq: {
    title: "Frequently Asked Questions",
    description:
      "Answers to common questions about Woodinville Sports Club membership, pricing, court booking, facility hours, cancellation policies, and guest access.",
    path: "/faq",
  },
  accessibility: {
    title: "Accessibility Statement Info",
    description:
      "Learn about WSC's digital accessibility commitment, WCAG compliance efforts, inclusive website updates, and how to request help or accommodations.",
    path: "/accessibility",
  },
} as const;
