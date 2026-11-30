import { execFileSync } from "node:child_process";

// End-to-end: check availability (skip if Windows Sandbox is not installed).
const out = execFileSync(
  "node",
  ["dist/cli.js", "available"],
  { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] },
);
if (!out.includes("winsandbox: available=")) {
  throw new Error(`unexpected output: ${out}`);
}

console.log("E2E OK: winsandbox availability check ran");
console.log(out.trim());
