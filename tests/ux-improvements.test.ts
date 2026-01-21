import { describe, it, expect, beforeEach } from "vitest";
import fs from "fs";
import path from "path";
import { getByRole, getByLabelText, fireEvent } from "@testing-library/dom";
import { JSDOM } from "jsdom";

describe("UX Improvements", () => {
  let dom;
  let container;

  beforeEach(() => {
    const html = fs.readFileSync(
      path.resolve(__dirname, "../index.html"),
      "utf8",
    );
    dom = new JSDOM(html, {
      runScripts: "dangerously",
      resources: "usable",
      url: "http://localhost/",
    });
    container = dom.window.document.body;
  });

  it("moves focus to success message after submission", async () => {
    const form = container.querySelector("form");
    const input = getByLabelText(container, "Email address");

    input.value = "test@example.com";
    fireEvent.submit(form);

    // Wait for async operation (800ms in source)
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const successMessage = container.querySelector("#success-message");

    // Check if success message is the active element
    // This requires tabindex="-1" on the element
    expect(dom.window.document.activeElement).toBe(successMessage);
  });

  it("displays a loading spinner and updates aria-label during submission", async () => {
    const form = container.querySelector("form");
    const button = container.querySelector("button[type='submit']"); // Get button directly to avoid name mismatch if aria-label changes too fast, though initial find should work
    const input = getByLabelText(container, "Email address");

    input.value = "test@example.com";
    fireEvent.submit(form);

    // Immediately after submit (during loading)
    expect(button.disabled).toBe(true);
    expect(button.getAttribute("aria-label")).toBe("Submitting...");
    expect(button.querySelector(".spinner")).toBeTruthy();
  });
});
