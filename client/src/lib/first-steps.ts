import {
  adultClasses,
  golfDirectory,
  golfSessionEnd,
  juniorClasses,
  winterRegistration,
  type GolfClass,
} from "@/components/GolfProgramGuide";
import { COURT_RESERVE_PORTAL_URL } from "@/lib/booking-links";
import { membershipPasses } from "@/lib/membership-passes";
import { seasonalState } from "@/lib/session-calendar";

export const players = [
  { id: "child", label: "A child" },
  { id: "adult", label: "An adult" },
] as const;

export const sports = [
  { id: "tennis", label: "Tennis" },
  { id: "golf", label: "Golf" },
  { id: "pickleball", label: "Pickleball" },
  { id: "fitness", label: "Fitness" },
] as const;

export type Player = (typeof players)[number]["id"];
export type Sport = (typeof sports)[number]["id"];

export interface FirstStep {
  title: string;
  intro: string;
  image: { src: string; alt: string; position: string };
  facts: { label: string; lines: string[] }[];
  action: { label: string; href: string };
  more: { label: string; href: string };
  // Something a newcomer can do without signing up for the class above.
  alternative?: string;
}

const classPass = membershipPasses.find(p => p.id === "class-registration")!;
export const classPassPrice = `${classPass.rates[0].price} + tax a year`;
const passFact = {
  label: "Pass",
  lines: [`${classPass.name}, ${classPassPrice} for your household.`],
};

// Keep in step with DrivingRange.tsx and Pickleball.tsx; new-here.test.ts checks both.
export const smallBucketPrice = "$10";
export const walkInOpenPlay = { weekday: "$23", weekend: "$20" };

const courtShoes = (sport: string) =>
  `${sport} court shoes. Sneakers and running shoes can’t be worn on court.`;

// Camps share the club calendar but are not where weekly classes start.
export function classSessionText(today: string) {
  const { current, next, open } = seasonalState(today);
  const upcoming = open ?? next;
  const lines: string[] = [];
  if (current && !current.name.includes("Camps"))
    lines.push(`${current.name} classes run through ${current.end}.`);
  if (upcoming && !upcoming.name.includes("Camps"))
    lines.push(
      `${upcoming.name} starts ${upcoming.start}.${upcoming === open ? " Registration is open." : ""}`
    );
  return lines.length
    ? lines.join(" ")
    : "Check CourtReserve for the next session.";
}

function golfFacts(classes: GolfClass[], today: string) {
  if (today > golfSessionEnd)
    return [
      {
        label: "When and price",
        lines: ["CourtReserve lists current class times and prices."],
      },
    ];
  return [
    { label: "When", lines: ["Winter 1 runs January 4 to February 7, 2027."] },
    ...classes.map(c => ({
      label: c.ages ?? "Class",
      lines: [
        `${c.name}. ${c.times.join("; ")}.`,
        `$${c.single} + tax for one class when there’s space, or $${c.series} + tax for five${c.priceNote ? ` (${c.priceNote})` : ""}.`,
      ],
    })),
  ];
}

export function firstStep(
  player: Player,
  sport: Sport,
  today: string
): FirstStep {
  const child = player === "child";
  const portal = {
    label: "Find a class in CourtReserve",
    href: COURT_RESERVE_PORTAL_URL,
  };
  const golfAction = {
    label: "See golf classes in CourtReserve",
    href: today > golfSessionEnd ? golfDirectory : winterRegistration,
  };

  switch (sport) {
    case "tennis":
      return child
        ? {
            title: "Start with Tier 1 Core Jump Start",
            intro:
              "Kids’ tennis at Woodinville is taught by Tier 1. Core Jump Start is their class for children who have never been on a court, with movement games and first swings. Core takes juniors from age 3, and you can register without an evaluation.",
            image: {
              src: "/images/wsc/tennis-core-group.webp",
              alt: "Young tennis players on court with their WSC coach",
              position: "center 38%",
            },
            facts: [
              { label: "When", lines: [classSessionText(today)] },
              {
                label: "Price",
                lines: ["CourtReserve shows the price for each class."],
              },
              passFact,
              {
                label: "Bring",
                lines: [
                  courtShoes("Tennis"),
                  "A racket if you have one. If not, call us before the first class.",
                ],
              },
            ],
            action: portal,
            more: { label: "See junior tennis", href: "/tennis#junior-tennis" },
            alternative:
              "Has your child played before, or are they older? Email Tier1@woodinvillesportsclub.com and a Tier 1 coach will suggest a level.",
          }
        : {
            title: "Start with Intro to Tennis",
            intro:
              "For adults with little or no tennis experience. You’ll learn the five basic strokes, grips and footwork.",
            image: {
              src: "/images/wsc/tennis-adult-clinic.webp",
              alt: "An adult tennis player practicing with a WSC coach",
              position: "center 45%",
            },
            facts: [
              { label: "When", lines: [classSessionText(today)] },
              {
                label: "Price",
                lines: [
                  "Adult classes are typically $45 to $75 + tax each, or $225 to $325 + tax for a five-week session.",
                ],
              },
              passFact,
              {
                label: "Bring",
                lines: [
                  courtShoes("Tennis"),
                  "A racket if you have one. If not, call us before your first class.",
                ],
              },
            ],
            action: portal,
            more: { label: "See adult tennis", href: "/tennis/adult" },
            alternative:
              "Played before? Email Connor Vordale, our Adult Tennis Director, at cvordale@woodinvillesportsclub.com for help choosing a class.",
          };
    case "golf":
      return child
        ? {
            title: "Start with a class for their age",
            intro:
              "Tier 1 Golf Academy teaches junior golf here: putting games and first swings for the youngest, then grip, stance and swing basics from age 7.",
            image: {
              src: "/images/wsc/junior-golf-academy-group.webp",
              alt: "Junior golfers together at Woodinville Sports Club",
              position: "center 40%",
            },
            facts: [
              ...golfFacts(
                juniorClasses.filter(c => c.name !== "High Performance"),
                today
              ),
              passFact,
              {
                label: "Bring",
                lines: [
                  "Equipment is provided for ages 4 to 6. For older children, bring clubs if you have them.",
                ],
              },
            ],
            action: golfAction,
            more: { label: "See golf classes", href: "/golf#junior-golf" },
            alternative:
              "Not sure which class fits? Email Tier1golf@woodinvillesportsclub.com.",
          }
        : {
            title: "Start with Coed Intro golf",
            intro: "A 90-minute evening class with Tier 1 Golf Academy for adults who are new to golf.",
            image: {
              src: "/images/wsc/golf-range-sunset.webp",
              alt: "The driving range at Woodinville Sports Club at sunset",
              position: "center 58%",
            },
            facts: [
              ...golfFacts(
                adultClasses.filter(c => c.name === "Coed Intro"),
                today
              ),
              passFact,
              {
                label: "Bring",
                lines: [
                  "Golf clubs if you have them. If not, call the golf desk at (425) 485-7319.",
                ],
              },
            ],
            action: golfAction,
            more: { label: "See golf at WSC", href: "/golf" },
            alternative: `Want to try it first? The driving range is open to everyone from 9 am to 10 pm every day. A small bucket is ${smallBucketPrice} + tax and you don’t need a pass.`,
          };
    case "pickleball":
      return child
        ? {
            title: "Start with a call to the front desk",
            intro:
              "Our beginner class, Intro to Pickleball, doesn’t list an age range. Call (425) 487-1090 and we’ll tell you whether it suits your child.",
            image: {
              src: "/images/wsc/pickleball-dome.webp",
              alt: "Pickleball courts inside the Dome at Woodinville Sports Club",
              position: "center",
            },
            facts: [
              {
                label: "Price",
                lines: ["CourtReserve shows the price for each class."],
              },
              passFact,
              {
                label: "Bring",
                lines: [
                  courtShoes("Pickleball"),
                  "A paddle if you have one.",
                ],
              },
            ],
            action: { label: "Call (425) 487-1090", href: "tel:+14254871090" },
            more: { label: "See pickleball", href: "/pickleball" },
          }
        : {
            title: "Start with Intro to Pickleball",
            intro:
              "A beginner class in the Dome. You’ll learn grips, serving, scoring and where to stand, then play modified matches.",
            image: {
              src: "/images/wsc/pickleball-serve-action.webp",
              alt: "A pickleball player tracking the ball during indoor play",
              position: "center 24%",
            },
            facts: [
              {
                label: "When and price",
                lines: ["CourtReserve lists class dates and prices."],
              },
              passFact,
              {
                label: "Bring",
                lines: [
                  courtShoes("Pickleball"),
                  "A paddle if you have one. If not, call us before you come.",
                ],
              },
            ],
            action: portal,
            more: {
              label: "See open play times",
              href: "/pickleball#open-play-schedule",
            },
            alternative: `Know the basics already? Walk in to open play without a pass. It’s ${walkInOpenPlay.weekday} + tax on weekdays and ${walkInOpenPlay.weekend} + tax on weekends.`,
          };
    case "fitness":
      return {
        title: "Start with a free fitness assessment",
        intro: child
          ? "A coach talks with you about your child’s goals, looks at how they move and suggests what to work on."
          : "A coach talks with you about your goals, looks at how you move and suggests what to work on.",
        image: child
          ? {
              src: "/images/wsc/apl-speed-training.webp",
              alt: "Young athletes running speed drills at Woodinville Sports Club",
              position: "center 8%",
            }
          : {
              src: "/images/wsc/apl-adult-group.webp",
              alt: "Adults training together in the Athletic Performance Lab",
              position: "center 35%",
            },
        facts: [
          {
            label: "When",
            lines: [
              "Send the short form and our fitness team will contact you to set a time.",
            ],
          },
          { label: "Price", lines: ["Free."] },
          {
            label: "Bring",
            lines: ["Workout clothes and non-marking athletic shoes."],
          },
        ],
        action: {
          label: "Request a free assessment",
          href: "/fitness#free-fitness-assessment",
        },
        more: child
          ? { label: "See classes by age", href: "/fitness#class-schedule" }
          : { label: "See the gym", href: "/gym" },
        alternative: child
          ? undefined
          : `Just want to use the gym? An individual ${membershipPasses.find(p => p.id === "all-access")!.name} is ${membershipPasses.find(p => p.id === "all-access")!.rates[0].price} + tax a month.`,
      };
  }
}
