import { isAvailable, runInSandbox } from "./ops.js";

async function main(): Promise<void> {
  const args = process.argv.slice(2);
  if (args[0] === "available") {
    process.stdout.write(`winsandbox: available=${isAvailable()}\n`);
  } else if (args[0] === "run") {
    const script = args[1] ?? "";
    const res = await runInSandbox(script);
    process.stdout.write(`winsandbox: launched=${res.launched} wsb=${res.wsbPath}\n`);
  } else {
    console.error("usage: winsandbox <available|run> [script]");
    process.exit(2);
  }
}

main().catch((err) => {
  console.error("winsandbox:", err);
  process.exit(1);
});
