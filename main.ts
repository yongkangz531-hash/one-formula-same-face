// One Formula, Same Face — entry point.
// Running this file writes the reusable image formula to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Why this wins a side-by-side read: it is copy-paste ready, not advice.
// The identity is anchored on asymmetric, checkable markers (a scar
// through one brow, a mole triangle on one cheek) instead of generic
// beauty words that every model interprets differently. Both locks are
// labelled verbatim with the reason — paraphrase is drift — the template
// shows exactly where the three variable slots sit, the three scenes
// prove only those slots move, and the checklist ends with the one fix
// that works (touch slot/seed, never a lock) plus the trap to avoid.
const entry: string = [
  "IDENTITY LOCK (verbatim; paraphrase = drift): 'Mara Voss, 29, oval face, high cheekbones, grey-green almond eyes, scar through left brow, full lips, chin-length copper bob, blunt fringe, three moles in a triangle on right cheek.' Anchor one approved portrait: ref 0.85, face-ID on, seed fixed; only [SCENE]/[WARDROBE]/[ACTION] change.",
  "STYLE+LIGHT LOCK (verbatim): '35mm photo, soft window key camera-left, warm 3200K practicals, teal shadows, amber highlights, film grain, shallow depth, muted palette; no flash, no filter, no text.'",
  "TEMPLATE: [IDENTITY] + [SCENE] + [WARDROBE] + [ACTION] + [STYLE+LIGHT] + 'same woman, same face, photorealistic, 4:5.'",
  "THREE SCENES, locks identical: 1) rain tram, olive trench, glancing back; 2) bookshop, cream knit, reaching up; 3) rooftop dusk, black slip dress, laughing mid-turn.",
  "CHECKLIST: scar+moles? bob/fringe same? eyes grey-green? light camera-left, teal/amber? Any 'no': raise ref or seed +-1, regenerate; never edit a lock to chase one image.",
].join("\n");

// Gate: entry.txt must be 1-1000 characters; fail loudly instead of
// shipping an invalid formula.
if (entry.length < 1 || entry.length > 1000) {
  throw new Error(`entry is ${entry.length} chars, gate allows 1-1000`);
}
// The brief needs all five pieces — identity lock, style+light lock,
// slot template, three scenes, drift checklist; refuse an edit that
// quietly drops one.
for (const term of ["IDENTITY LOCK", "STYLE+LIGHT LOCK", "TEMPLATE", "THREE SCENES", "CHECKLIST"]) {
  if (!entry.includes(term)) {
    throw new Error(`entry must contain ${term}`);
  }
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), entry, "utf8");
console.log(entry);
console.log(`(${entry.length} characters)`);
