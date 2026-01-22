import { describe, it, expect, beforeEach } from "vitest";
import fs from "fs";
import path from "path";
import { getByRole, fireEvent, waitFor } from "@testing-library/dom";
import { JSDOM } from "jsdom";

describe("UX Improvements", () => {
  let dom;
  let container;

  beforeEach(() => {
    const html = fs.readFileSync(
      path.resolve(__dirname, "../index.html"),
      "utf8",
    );
    // Include url option to enable secure context features if needed and avoid origin issues
    dom = new JSDOM(html, {
      runScripts: "dangerously",
      resources: "usable",
      url: "http://localhost/",
    });
    container = dom.window.document.body;
  });

  it("shows a loading spinner and updates aria-label when submitting", async () => {
    const form = container.querySelector("form");
    const button = getByRole(container, "button", { name: "Subscribe" });
    const input = container.querySelector("#email");

    input.value = "test@example.com";

    fireEvent.submit(form);

    expect(button.disabled).toBe(true);
    // Check for updated aria-label
    expect(button.getAttribute("aria-label")).toBe("Submitting...");
    // Check for spinner class
    expect(container.querySelector(".spinner")).toBeTruthy();
  });

  it("focuses the success message programmatically", async () => {
    const form = container.querySelector("form");
    const input = container.querySelector("#email");
    input.value = "test@example.com";

    fireEvent.submit(form);

    // Wait for the timeout in the script (800ms)
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const successMessage = container.querySelector("#success-message");
    // Verify tabindex is set to allow programmatic focus
    expect(successMessage.getAttribute("tabindex")).toBe("-1");
    // Verify it is the active element
    expect(dom.window.document.activeElement).toBe(successMessage);
  });
});
