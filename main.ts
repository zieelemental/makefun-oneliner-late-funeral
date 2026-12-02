// Entry for "Late Line, Big Laugh" — the funniest one-line excuse for being late to work.
// The joke works because it stacks two polite rules against each other: you must
// not cut in front of a funeral procession, so the GPS becomes an accomplice that
// forces you to stay slow — and "rude to overtake" is the straight-faced excuse.
// Wording note: "rerouted me through" keeps the driver passive (the GPS did it),
// while "felt rude" keeps the tone believable enough that a boss might hear it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE =
  "My GPS rerouted me through a funeral procession, and it felt rude to overtake.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY_LINE, "utf8");
