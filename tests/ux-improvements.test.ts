import { describe, it, expect, beforeEach } from "vitest";
import fs from "fs";
import path from "path";
import { JSDOM } from "jsdom";

describe("UX Improvements", () => {
  let dom;
  let container;

  beforeEach(() => {
    const html = fs.readFileSync(
      path.resolve(__dirname, "../index.html"),
      "utf8",
    );
    // memory says: url: "http://localhost/" is required to prevent security errors (e.g., with localStorage or focus).
    dom = new JSDOM(html, {
      runScripts: "dangerously",
      resources: "usable",
      url: "http://localhost/",
    });
    container = dom.window.document.body;
  });

  it("moves focus to success message after submission", async () => {
    const form = container.querySelector("form");
    const input = container.querySelector("#email");
    input.value = "test@example.com";

    const submitEvent = new dom.window.Event("submit");
    form.dispatchEvent(submitEvent);

    // Wait for the simulated API call (800ms in source)
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const successMessage = container.querySelector("#success-message");

    // This assertion should fail if the element is not focusable
    expect(dom.window.document.activeElement).toBe(successMessage);
  });
});
