import { cpSync } from "node:fs";
const from = "node_modules/@designcodeio/threeui/lib-dist/assets/landing-pages";
const to = "public/landing-pages";
for (const path of ["kage.html", "secret-pathways-assets"]) {
  cpSync(`${from}/${path}`, `${to}/${path}`, { recursive: true });
}
cpSync("customised/kage.html", `${to}/kage.html`);
