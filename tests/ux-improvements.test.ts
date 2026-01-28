import { describe, it, expect, beforeEach } from "vitest";
import fs from "fs";
import path from "path";
import { getByRole, getByLabelText, fireEvent } from "@testing-library/dom";
import { JSDOM } from "jsdom";

describe("UX Improvements", () => {
  let dom: JSDOM;
  let container: HTMLElement;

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

  it("shows accessible loading state and manages focus on submit", async () => {
    const form = container.querySelector("form") as HTMLFormElement;
    const input = getByLabelText(
      container,
      "Email address",
    ) as HTMLInputElement;
    const button = getByRole(container, "button", {
      name: "Subscribe",
    }) as HTMLButtonElement;

    input.value = "test@example.com";

    // Simulate submit
    fireEvent.submit(form);

    // 1. Verify Loading State
    // Button should be disabled
    expect(button.disabled).toBe(true);

    // Button should have updated aria-label
    expect(button.getAttribute("aria-label")).toBe("Submitting...");

    // Button should contain spinner
    const spinner = button.querySelector(".spinner");
    expect(spinner).toBeTruthy();

    // 2. Verify Focus Management (after success)

    // Wait for the async operation (simulated by setTimeout in script)
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const successMessage = container.querySelector(
      "#success-message",
    ) as HTMLElement;

    // Success message should be visible
    expect(successMessage.getAttribute("aria-hidden")).toBe("false");

    // Success message should have tabindex="-1" to be programmatically focusable
    expect(successMessage.getAttribute("tabindex")).toBe("-1");

    // Success message should be focused
    expect(dom.window.document.activeElement).toBe(successMessage);
  });
});
