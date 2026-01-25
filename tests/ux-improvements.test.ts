import { describe, it, expect, beforeEach } from "vitest";
import fs from "fs";
import path from "path";
import {
  getByRole,
  getByLabelText,
  fireEvent,
  waitFor,
} from "@testing-library/dom";
import { JSDOM } from "jsdom";

describe("UX Improvements", () => {
  let dom: JSDOM;
  let container: HTMLElement;

  beforeEach(() => {
    const html = fs.readFileSync(
      path.resolve(__dirname, "../index.html"),
      "utf8",
    );
    // memory: When instantiating JSDOM in tests for this project, the options { runScripts: "dangerously", resources: "usable", url: "http://localhost/" } are required
    dom = new JSDOM(html, {
      runScripts: "dangerously",
      resources: "usable",
      url: "http://localhost/",
    });
    container = dom.window.document.body;
  });

  it("shows a spinner and updates aria-label while submitting", async () => {
    const form = container.querySelector("form");
    const input = getByLabelText(
      container,
      "Email address",
    ) as HTMLInputElement;
    const button = getByRole(container, "button", { name: "Subscribe" });

    input.value = "test@example.com";

    // Submit the form
    fireEvent.submit(form!);

    // Check loading state immediately
    expect(button.getAttribute("aria-label")).toBe("Submitting...");
    expect(button.querySelector(".spinner")).toBeTruthy();
    expect(button.disabled).toBe(true);
  });

  it("focuses the success message after submission", async () => {
    const form = container.querySelector("form");
    const input = getByLabelText(
      container,
      "Email address",
    ) as HTMLInputElement;

    input.value = "test@example.com";
    fireEvent.submit(form!);

    // Wait for the async operation (800ms in code)
    // memory: tests to use longer wait times (e.g., 2000ms)
    await waitFor(
      () => {
        const successMessage = container.querySelector("#success-message");
        expect(successMessage?.getAttribute("aria-hidden")).toBe("false");
      },
      { container, timeout: 2000 },
    );

    const successMessage = container.querySelector("#success-message");

    // Verify focus
    expect(dom.window.document.activeElement).toBe(successMessage);

    // Verify tabindex is set (crucial for focus to work on div)
    expect(successMessage?.getAttribute("tabindex")).toBe("-1");
  });
});
