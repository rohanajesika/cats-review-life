// Your Cat's One-Line Review of Your Life Choices — make.fun bounty
// u-azazex-your-cat-s-one-line-review-of-your-life-101bca70
//
// The entry is one line, written in the cat's own voice, reviewing its
// human's life choices. It is fully deterministic: the same line every
// run, no network, no randomness, no input read. It writes the text to
// /output/entry.txt and nothing else.
//
// The line: the cat reviews its human the way a manager reviews an
// employee — a star rating with a verdict. The human works long hours
// to afford expensive salmon; the cat sniffs it once and buries it.
// The turn is the verdict: a great provider, a terrible menu planner.
// Fresh angle: no "feed me", no knocking things off tables, no "I run
// this house" — the joke is the performance review, and the cat's
// disdain for the menu, not the money. The review framing ("I give his
// life choices 2 stars") keeps the line on the brief's first criterion:
// a review of the human's life choices, not just a cat observation.

import { writeFileSync, mkdirSync } from "node:fs";

// The review. Three beats: the hours the human works, the salmon the
// cat rejects, and the star rating at the end — praise first, then the
// verdict, so the laugh lands where the sentence stops. "Bury" beats
// "walk away from": burying uneaten food is a specific cat behaviour,
// more vivid and more disdainful, and "afford" names the money the
// human traded its hours for.
const CAT_REVIEW =
  "My human works 60 hours a week to afford the salmon I sniff once and bury. I give his life choices 2 stars: great provider, terrible menu planning.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", CAT_REVIEW, "utf8");
