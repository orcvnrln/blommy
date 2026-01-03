import { describe, it, expect, beforeEach } from "vitest";
import fs from "fs";
import path from "path";
import { JSDOM } from "jsdom";

describe("Landing Page", () => {
  let dom;
  let document;

  beforeEach(() => {
    const html = fs.readFileSync(
      path.resolve(__dirname, "../index.html"),
      "utf8",
    );
    dom = new JSDOM(html);
    document = dom.window.document;
  });

  it("should have a status badge with correct role", () => {
    const badge = document.querySelector(".status-badge");
    expect(badge).toBeTruthy();
    expect(badge.getAttribute("role")).toBe("status");
    expect(badge.textContent).toContain("Under Construction");
  });

  it("should have correct title", () => {
    expect(document.title).toContain("Coming Soon");
  });

  it("should have semantic main tag", () => {
    const main = document.querySelector("main");
    expect(main).toBeTruthy();
  });

  it("should define dark mode variables", () => {
    const html = fs.readFileSync(
      path.resolve(__dirname, "../index.html"),
      "utf8",
    );
    expect(html).toContain("@media (prefers-color-scheme: dark)");
    expect(html).toContain("--bg-color: #111827");
  });
});
