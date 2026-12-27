import { formatFullAddress, site } from "@/lib/site";

/** Shown on the personal training page and published as FAQ structured data. */
export const ptFaq: { question: string; answer: string }[] = [
  {
    question: "Where is Ajax Fitness?",
    answer: `We are at ${formatFullAddress()}, in the middle of town. The gym is open every day, ${site.hours.access}.`,
  },
  {
    question: "Who are the personal trainers at Ajax Fitness?",
    answer:
      "Roman Garcia leads the training team and has coached since 2010 (NSCA, TSAC-F, ACE). Erin Young is a certified and licensed athletic trainer. Alie James is a personal trainer and wellness coach with more than twenty years of coaching experience.",
  },
  {
    question: "How much does personal training cost in Aspen?",
    answer: `Every package is built around the person, so we talk first and then give you a price for what fits. Call ${site.phoneDisplay} or send us a note and we will walk you through the options.`,
  },
  {
    question: "I’m only visiting Aspen. Can I book a personal trainer?",
    answer:
      "Yes. Visitors book one-to-one sessions for a few days, a week, or a season. Tell us your dates and what you want to work on, and we will match you with a coach.",
  },
  {
    question: "Can a trainer get me ready for ski season?",
    answer:
      "Yes. Ski preparation is some of the most common work we do: leg and trunk strength, balance, and the conditioning to ski full days. Your coach builds it around how much time you have before you are on the mountain.",
  },
  {
    question: "I’m new to the gym, or coming back after an injury. Is this for me?",
    answer:
      "Yes. Many of our clients start in their fifties, sixties, and seventies, or come back after time off. Erin Young is a licensed athletic trainer and works with people rebuilding strength after an injury.",
  },
  {
    question: "How do you measure progress?",
    answer:
      "We start with an InBody body-composition scan and a strength check on the OxeFit XP1. We repeat both every few months so you can see what has changed.",
  },
];
