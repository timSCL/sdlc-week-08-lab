import { readdir, readFile } from "node:fs/promises";
const dir = new URL("../test/", import.meta.url);
for (const name of await readdir(dir)) {
  if (!name.endsWith(".test.js")) continue;
  const source = await readFile(new URL(name, dir), "utf8");
  if (source.includes("TODO(student)") || /\btest\.skip\s*\(/.test(source)) {
    console.error(`Complete the classroom exercises in ${name}`);
    process.exitCode = 1;
  }
}
if (!process.exitCode) console.log("Classroom completion markers cleared.");
