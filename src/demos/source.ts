import { readFileSync } from "node:fs";
import { join } from "node:path";

const FILES = ["claim.ts", "pickQuality.ts"] as const;
export type DemoFile = (typeof FILES)[number];

/** A demo's own source, read while the site builds. What a page shows is
 *  therefore always the code it runs. */
export const demoSource = (file: DemoFile) =>
  readFileSync(join(process.cwd(), "src/demos", file), "utf8").trim();

export const demoFiles = () =>
  Object.fromEntries(FILES.map((file) => [file, demoSource(file)]));
