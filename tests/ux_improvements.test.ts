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
    dom = new JSDOM(html, { runScripts: "dangerously", resources: "usable" });
    container = dom.window.document.body;
  });

  it("updates button state and manages focus correctly on submit", async () => {
    const form = container.querySelector("form");
    const input = getByLabelText(container, "Email address");
    const button = getByRole(container, "button", { name: "Subscribe" });

    input.value = "ux@example.com";

    // Simulate submit
    fireEvent.submit(form);

    // CHECK 1: Loading State
    // Expect button to be disabled
    expect(button.disabled).toBe(true);

    // Expect aria-label to be "Submitting..."
    expect(button.getAttribute("aria-label")).toBe("Submitting...");

    // Expect spinner class to be present (we will add this class)
    // Note: Currently it puts "..." text.
    expect(button.querySelector(".spinner")).toBeTruthy();

    // Wait for async operation (800ms in code, wait 1000ms here)
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // CHECK 2: Focus Management
    const successMessage = container.querySelector("#success-message");
    // Expect success message to be visible
    expect(successMessage.getAttribute("aria-hidden")).toBe("false");

    // Expect success message to have tabindex -1
    expect(successMessage.getAttribute("tabindex")).toBe("-1");

    // Expect success message to be the active element (focused)
    expect(dom.window.document.activeElement).toBe(successMessage);
  });
});
