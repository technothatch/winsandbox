import { describe, it, expect, vi, beforeEach } from "vitest";

vi.mock("node:child_process", () => ({
  spawn: vi.fn(() => ({ unref: vi.fn() })),
  execSync: vi.fn(() => Buffer.from("")),
}));

import { isAvailable, runInSandbox } from "../src/ops.js";

describe("winsandbox ops", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("isAvailable returns true when where succeeds", () => {
    // execSync mock returns Buffer (success) by default
    expect(isAvailable()).toBe(true);
  });

  it("runInSandbox throws when not available", async () => {
    // Force unavailable by mocking execSync to throw
    const { execSync } = await import("node:child_process");
    (execSync as ReturnType<typeof vi.fn>).mockImplementation(() => {
      throw new Error("not found");
    });
    await expect(runInSandbox("Write-Output 'hi'")).rejects.toThrow(/not available/);
  });
});
