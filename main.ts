// Bitcoin Next Friday: One Number, One Reason — make.fun entry.
// Writes the call to $MAKEFUN_OUTPUT_DIR/entry.txt and prints it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const call = [
  "$49,350 next Friday: the week's $571M spot-ETF bid grinds BTC back",
  "to the $50,000 wall where Dec. 10's breakdown sellers are waiting",
  "— up to it, not through it.",
].join(" ");

const target = process.env.MAKEFUN_OUTPUT_DIR ?? ".";
mkdirSync(target, { recursive: true });
writeFileSync(join(target, "entry.txt"), call + "\n", "utf8");
process.stdout.write(call + "\n");
