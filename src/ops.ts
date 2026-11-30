import { spawn, execSync } from "node:child_process";
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";

export interface SandboxResult {
  launched: boolean;
  wsbPath: string;
}

export function isAvailable(): boolean {
  try {
    execSync("where WindowsSandbox.exe", { stdio: "ignore" });
    return true;
  } catch {
    return false;
  }
}

/** Generate a .wsb config and launch Windows Sandbox with the given PowerShell script. */
export async function runInSandbox(script: string): Promise<SandboxResult> {
  if (!isAvailable()) {
    throw new Error("winsandbox: Windows Sandbox is not available on this host");
  }
  const dir = join(tmpdir(), "winsandbox-" + Date.now());
  mkdirSync(dir, { recursive: true });
  const scriptPath = join(dir, "run.ps1");
  writeFileSync(scriptPath, script, "utf8");
  const wsbPath = join(dir, "run.wsb");
  const wsb = [
    "<Configuration>",
    "  <MappedFolders>",
    "    <MappedFolder>",
    `      <HostFolder>${dir}</HostFolder>`,
    "      <SandboxFolder>C:\\\\sandbox</SandboxFolder>",
    "      <ReadOnly>false</ReadOnly>",
    "    </MappedFolder>",
    "  </MappedFolders>",
    "  <LogonCommand>",
    "    <Command>powershell.exe -ExecutionPolicy Bypass -File C:\\sandbox\\run.ps1</Command>",
    "  </LogonCommand>",
    "</Configuration>",
  ].join("\\n");
  writeFileSync(wsbPath, wsb, "utf8");

  spawn("WindowsSandbox.exe", [wsbPath], { detached: true, stdio: "ignore" }).unref();
  return { launched: true, wsbPath };
}
