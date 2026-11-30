import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { isAvailable, runInSandbox } from "./ops.js";

export function registerSandboxTools(server: McpServer): void {
  server.tool(
    "run_in_sandbox",
    "Run a PowerShell script inside Windows Sandbox (isolated).",
    { script: z.string() },
    async ({ script }) => {
      const res = await runInSandbox(script);
      return { content: [{ type: "text", text: `winsandbox: launched=${res.launched} wsb=${res.wsbPath}` }] };
    },
  );

  server.tool(
    "sandbox_available",
    "Check whether Windows Sandbox is available on this host.",
    async () => {
      return { content: [{ type: "text", text: `winsandbox: available=${isAvailable()}` }] };
    },
  );
}
