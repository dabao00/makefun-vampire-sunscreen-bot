import { mkdirSync, writeFileSync } from "node:fs";

// Final line: the vampire's own powers are the setup — charm a room, outrun
// a mob, survive centuries — and the sun is the one thing none of them work
// on. That twist is the joke (the sun can't be negotiated with), the close
// is the buy ("daylight, finally on your terms"), and it avoids the standard
// coffin / mirror / garlic jokes entirely. 139 chars, limit 199.
const ENTRY =
  "You can charm a room, outrun a mob and survive centuries — but you can't negotiate with the sun. SPF 1000: daylight, finally on your terms.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
