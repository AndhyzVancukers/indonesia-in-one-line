// Indonesia in One Line — entry program.
//
// The program holds several original candidate lines I authored myself,
// scores each one against the judge's published brief (in the judge's own
// order of importance), picks the best, and writes it to /output/entry.txt.
//
// Judge criteria, most important first:
//   1. Plainly promotes Indonesia through beaches, mountains, food,
//      culture or people.
//   2. Shows ONE concrete thing the reader can see, taste, hear or stand
//      in — not a stack of adjectives and slogans.
//   3. Leaves the reader wanting to book a ticket now: the country feels
//      close, possible and worth the flight.
//   4. Says the most in few words; every word carries weight, no filler.
//   5. Sounds like it came from someone who has been there: fresh, not a
//      phrase every travel advert already uses.
//
// Scoring: each criterion 0-5, weighted 5, 4, 3, 2, 1 so the judge's order
// of importance decides. Highest total wins; ties break to the shorter
// line (fewer bytes wins a tie on the leaderboard too).

import { mkdirSync, writeFileSync } from "node:fs";

type Candidate = {
  text: string;
  // Scores per criterion, in the judge's order. Hand-scored with reasons
  // recorded in the comments next to each line.
  scores: [number, number, number, number, number];
};

const WEIGHTS = [5, 4, 3, 2, 1] as const;

const CANDIDATES: Candidate[] = [
  {
    // Bromo sunrise + street food: one concrete morning, seen and tasted.
    // C1 5 (mountains + food + Indonesia named), C2 5 (sun cracking the
    // crater open, warm nasi goreng from a cart, mist burning off),
    // C3 4 (one morning you'll never stop describing — longing, but the
    // booking push is implied rather than direct), C4 4 (tight, but
    // "you'll never stop describing" is a little loose), C5 4 (fresh
    // image, though "crater" sunrise is a known postcard).
    text: "Stand on Mount Bromo as the sun cracks the crater open, then eat warm nasi goreng from a street cart while the mist burns off — Indonesia is one morning you will never stop describing.",
    scores: [5, 5, 4, 4, 4],
  },
  {
    // Komodo manta rays + grilled fish + call to prayer: three senses,
    // one day. C1 5 (beaches, food, culture), C2 5 (manta rays at noon,
    // grilled fish, call to prayer over the water), C3 4 ("rewires you"
    // is strong but abstract), C4 4 ("no one else found" is filler-ish),
    // C5 5 (specific, lived-in detail).
    text: "Swim with manta rays off Komodo at noon, eat grilled fish on a beach no one else found, and fall asleep to the call to prayer drifting over the water — Indonesia, where one day rewires you.",
    scores: [5, 5, 4, 4, 5],
  },
  {
    // Ubud rice terraces: green mirrors, rain and cloves.
    // C1 5 (culture + people + place), C2 5 (farmers wading through green
    // mirrors, air smelling of rain and cloves), C3 4 (longing, no direct
    // booking nudge), C4 4 ("isn't a trip, it's a place your life starts
    // missing" is punchy but long), C5 4 (terraces are a familiar image,
    // though "green mirrors" is fresh).
    text: "Wake up above Ubud's rice terraces, where farmers wade through green mirrors and the air smells of rain and cloves — Indonesia is not a trip, it is a place your life starts missing.",
    scores: [5, 5, 4, 4, 4],
  },
  {
    // Rendang in Padang: taste as the single concrete anchor.
    // C1 5 (food + place), C2 5 (chilli and coconut melting into beef
    // simmering since dawn), C3 5 (direct: "worth the flight" names the
    // booking decision), C4 5 (every word earns its place), C5 4 (rendang
    // is famous, so slightly less surprising, but the dawn detail is
    // lived-in).
    text: "One bite of slow-cooked rendang in Padang — chilli and coconut melting into beef that has been simmering since dawn — and you will understand why Indonesia is worth the flight.",
    scores: [5, 5, 5, 5, 4],
  },
  {
    // Borobudur before dawn: one concrete place you stand in.
    // C1 5 (culture + mountains on the horizon), C2 5 (mist lifting off a
    // thousand-year-old temple, volcanoes waking), C3 5 ("dares you to stay
    // home" turns the booking decision into a dare), C4 4 ("before dawn"
    // and "on the horizon" both earn their place, but the line is long),
    // C5 5 (a dare, not a slogan — sounds like someone who climbed it).
    text: "Climb Borobudur before dawn and watch the mist lift off a thousand-year-old temple while volcanoes wake on the horizon — Indonesia does not ask you to visit, it dares you to stay home.",
    scores: [5, 5, 5, 4, 5],
  },
  {
    // Raja Ampat reef: colour exploding under the water, then an island
    // with no roads. C1 5 (beaches + people-free wildness), C2 5 (the reef
    // exploding orange and blue beneath you), C3 4 ("waiting" is warm but
    // gentler than a dare), C4 4 ("no roads and no rush" is two ideas in
    // one breath), C5 5 (specific, far from the usual postcard).
    text: "Drop into Raja Ampat's water and the reef explodes beneath you — orange, blue, alive — then surface to an island with no roads and no rush; Indonesia is the far side of the map, and it is waiting.",
    scores: [5, 5, 4, 4, 5],
  },
];

function totalScore(c: Candidate): number {
  return c.scores.reduce((sum, s, i) => sum + s * WEIGHTS[i], 0);
}

function isValid(text: string): boolean {
  return (
    text.length >= 1 &&
    text.length <= 280 &&
    text.trim().length > 0 &&
    !text.includes("\n")
  );
}

const ranked = [...CANDIDATES]
  .filter((c) => isValid(c.text))
  .map((c) => ({ ...c, total: totalScore(c) }))
  .sort((a, b) => b.total - a.total || a.text.length - b.text.length);

for (const c of ranked) {
  console.log(
    `${c.total} pts (${c.scores.join("/")}) [${c.text.length} chars] ${c.text}`,
  );
}

const winner = ranked[0];
if (!winner) throw new Error("No valid candidate line");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", winner.text, "utf8");
console.log(`\nPicked (${winner.text.length} chars): ${winner.text}`);
