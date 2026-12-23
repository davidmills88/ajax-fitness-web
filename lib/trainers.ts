export type Trainer = {
  name: string;
  role: string;
  photo: string;
  paragraphs: string[];
};

export const trainers: Trainer[] = [
  {
    name: "Roman Garcia",
    photo: "/images/coaches/roman-garcia.webp",
    role: "Lead trainer and management",
    paragraphs: [
      "Roman has coached since 2010 and leads the training team at Ajax. He holds certifications from NSCA, TSAC-F, and ACE, and specializes in tactical strength and conditioning.",
      "His view is that steady progress wins: it’s not only about lifting weights, but about how you move and perform everywhere else. One Google review calls our trainers “top-notch, especially Roman.”",
    ],
  },
  {
    name: "Erin Young",
    photo: "/images/coaches/erin-young.webp",
    role: "Athletic trainer",
    paragraphs: [
      "Erin is a certified and licensed athletic trainer who came to the valley in 2013 and has worked in fitness and sports medicine here since. She is also FMS Level 1 certified.",
      "She works with clients building back strength after an injury, and with people chasing a specific strength and conditioning goal.",
    ],
  },
  {
    name: "Alie James",
    photo: "/images/coaches/alie-james.webp",
    role: "Personal trainer and wellness coach",
    paragraphs: [
      "Alie has more than twenty years of coaching behind her. She combines strength training with nutrition guidance, lifestyle changes, and real accountability.",
      "She works with beginners, athletes, and people coming back after a setback, and builds programs that are realistic for the life you have.",
    ],
  },
];
