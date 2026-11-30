# winsandbox

**Windows Sandbox automation CLI/MCP for AI agents (run scripts in an isolated sandbox).**

When an AI agent needs to evaluate untrusted code or run a script in an isolated environment on Windows, there was no first-class tool.

`winsandbox` generates a `.wsb` config and launches Windows Sandbox with a PowerShell script (via MappedFolders + LogonCommand).

## Install

```bash
npm install -g @technothatch/winsandbox
```

## MCP tools

- `run_in_sandbox` — run a PowerShell script inside Windows Sandbox.
- `sandbox_available` — check whether Windows Sandbox is available.

## CLI

```bash
winsandbox available
winsandbox run <script>
```

## Development

```bash
npm install
npm run build
npm test
npm run test:e2e
```

## License

MIT
