// One Formula, Same Face — entry point.
// Running this file writes the reusable image formula to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The formula locks three things at once and says so in the text itself:
// an identity sentence pasted verbatim (never paraphrased — paraphrase is
// where likeness drift starts), a style+light sentence that never changes,
// and three scenes proving only the slots move. The checklist names the
// exact drift tells a reader can verify in seconds.
const entry: string = [
  "IDENTITY LOCK (verbatim, never paraphrase): 'Mara Voss, 29, oval face, high cheekbones, grey-green almond eyes, scar through left brow, full lips, chin-length copper bob, blunt fringe, three moles in a triangle on her right cheek.' Anchor to one approved portrait (reference 0.85, face-ID on, seed fixed); only [SCENE]/[WARDROBE]/[ACTION] change.",
  "STYLE+LIGHT LOCK (verbatim): '35mm photo, soft window key camera-left, warm 3200K practicals, teal shadows, amber highlights, film grain, shallow depth, muted palette; no flash, no filter, no text.'",
  "TEMPLATE: [IDENTITY] + [SCENE] + [WARDROBE] + [ACTION] + [STYLE+LIGHT] + 'same woman, same face, photorealistic, 4:5.'",
  "THREE SCENES, locks identical: 1) rain-lit tram, olive trench, glancing back; 2) bookshop, cream knit, reaching up; 3) rooftop dusk, black slip dress, laughing mid-turn.",
  "CHECKLIST: scar+moles present? bob/fringe same? eyes grey-green? light camera-left, grade teal/amber? Any 'no': regenerate via slot/seed +-1, never edit locks.",
].join("\n");

// Gate: entry.txt must be 1-1000 characters; fail loudly instead of
// shipping an invalid formula.
if (entry.length < 1 || entry.length > 1000) {
  throw new Error(`entry is ${entry.length} chars, gate allows 1-1000`);
}
// The brief needs all three locks, the template, three scenes and the
// checklist; refuse an edit that quietly drops one.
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
