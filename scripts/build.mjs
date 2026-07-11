import { cp, mkdir, rm, writeFile } from "node:fs/promises";

await rm("dist", { recursive: true, force: true });
await mkdir("dist", { recursive: true });
await cp("src", "dist/src", { recursive: true });
await writeFile("dist/build-manifest.json", JSON.stringify({
  name: "managemate-example",
  version: "1.0.0",
  builtAt: new Date().toISOString(),
  files: ["src/greeting.mjs", "src/index.mjs"]
}, null, 2));
console.log("Built ManageMateExample into dist/");
