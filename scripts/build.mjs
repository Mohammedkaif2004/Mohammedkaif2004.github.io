// Copies the static site into out/ for GitHub Pages. There is no bundling step.
import { cp, mkdir, rm } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const output = new URL("out/", root);

const files = ["index.html", "styles.css", "script.js"];
const folders = ["assets/", "blog/", "public/"];

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
await Promise.all([
  ...files.map((name) => cp(new URL(name, root), new URL(name, output))),
  ...folders.map((name) => cp(new URL(name, root), new URL(name, output), { recursive: true })),
]);
console.log("Static site written to out/");
