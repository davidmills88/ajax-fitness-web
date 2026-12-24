export const placeholders = {
  hero: "/images/hero.jpg",
  strength: "/images/strength.jpg",
  recovery: "/images/recovery.jpg",
  longevity: "/images/longevity.jpg",
  pricing: "/images/pricing.jpg",
  visit: "/images/visit.jpg",
  hours: "/images/hours.jpg",
  photoBand: "/images/photo-band.jpg",
  strengthAlt: "/images/strength-alt.jpg",
  longevityAlt: "/images/longevity-alt.jpg",
  sauna: "/images/sauna.jpg",
  mural: "/images/mural-platform.jpg",
  turfRig: "/images/turf-rig.jpg",
  racks: "/images/racks.jpg",
  dumbbells: "/images/dumbbells.jpg",
  bands: "/images/bands.jpg",
  coachingFloor: "/images/coaching-floor.jpg",
  heavyBag: "/images/heavy-bag.jpg",
  deadlift: "/images/deadlift-smile.jpg",
  muralGym: "/images/mural-gym.jpg",
  coachDumbbell: "/images/coach-dumbbell.jpg",
  bandPress: "/images/band-press.jpg",
  racksLifting: "/images/racks-lifting.jpg",
  rigSession: "/images/rig-session.jpg",
  stretching: "/images/stretching.jpg",
  equipmentWall: "/images/equipment-wall.jpg",
  monkeyBars: "/images/monkey-bars.jpg",
} as const;

export type PhotoId = keyof typeof placeholders;

export const photoAlt: Record<PhotoId, string> = {
  hero: "Ajax Fitness strength aisle looking toward the windows.",
  strength: "Coach spotting a member pressing a hex dumbbell on an incline bench.",
  recovery: "Private cold plunge beside the infrared sauna at Ajax Fitness.",
  longevity: "Older member doing ab-wheel work with a trainer on the Ajax floor.",
  pricing: "Ajax Fitness weight floor with benches, machines, and a drink fridge.",
  visit: "Member running on a Precor treadmill by the windows.",
  hours: "Cable machine on the Ajax floor in front of the snow-mountain wall.",
  photoBand: "Member on a decline bench with a coach beside the treadmills.",
  strengthAlt: "Member jumping rope on the Ajax floor.",
  longevityAlt: "Older member on the floor with an ab wheel and a trainer nearby.",
  sauna: "Inside the infrared sauna at Ajax Fitness.",
  mural: "Lifting platform and bumper plates in front of the snowy-mountain mural at Ajax Fitness.",
  turfRig: "Turf training area under the rig at Ajax Fitness.",
  racks: "Squat racks and bumper plates along the mirror wall.",
  dumbbells: "Rack of hex dumbbells at Ajax Fitness.",
  bands: "Resistance bands hanging on the rig, with the aspen mural behind.",
  coachingFloor: "A coach working with a client on the gym floor.",
  heavyBag: "Heavy bag beside the kettlebell and slam ball rack.",
  coachDumbbell: "A coach talking a member through a dumbbell exercise.",
  muralGym: "Benches, cable machine and weights in front of the snowy-mountain mural at Ajax Fitness.",
  deadlift: "Member smiling at the bottom of a deadlift on the lifting platform.",
  bandPress: "Member doing a resistance-band press in front of the birch mural.",
  racksLifting: "Two members lifting at the squat racks under the ski mural.",
  rigSession: "Members training under the rig while a coach watches.",
  stretching: "Two members stretching and foam rolling on mats.",
  equipmentWall: "Kettlebells, bands and a heavy bag against the birch mural.",
  monkeyBars: "Member hanging from the monkey bars on the rig.",
};

export function altForSrc(src: string) {
  const match = (Object.keys(placeholders) as PhotoId[]).find(
    (id) => placeholders[id] === src,
  );
  return match ? photoAlt[match] : "Ajax Fitness in Aspen.";
}
