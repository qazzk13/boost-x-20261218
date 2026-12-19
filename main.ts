// boost-x-daily-20261218-2000 entry: prints the four X posts made for this round.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const data = JSON.parse(readFileSync(join(here, "POSTS.json"), "utf8")) as {
  posts: string[];
};

console.log("make.fun boost-x round 2026-12-18, code makefun-dinghy-frost-coast");
for (const [i, url] of data.posts.entries()) {
  console.log(`${i + 1}. ${url}`);
}
if (data.posts.length === 0) throw new Error("POSTS.json is empty");
console.log(`${data.posts.length} posts, all quoting @makefunai pool posts.`);
