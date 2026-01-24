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
    // Use the same options as index.test.ts with url for focus management
    dom = new JSDOM(html, {
      runScripts: "dangerously",
      resources: "usable",
      url: "http://localhost/",
    });
    container = dom.window.document.body;
  });

  it("shows accessible loading spinner on submit", async () => {
    const form = container.querySelector("form");
    const input = getByLabelText(container, "Email address");
    const button = getByRole(container, "button", { name: "Subscribe" });

    input.value = "test@example.com";

    // Simulate submit
    fireEvent.submit(form);

    // Expect loading state
    expect(button.disabled).toBe(true);
    // Check for updated aria-label
    expect(button.getAttribute("aria-label")).toBe("Submitting...");

    // Check for spinner - we expect a .spinner class
    const spinner = button.querySelector(".spinner");
    expect(spinner).toBeTruthy();
  });

  it("manages focus correctly on success", async () => {
    const form = container.querySelector("form");
    const input = getByLabelText(container, "Email address");

    input.value = "test@example.com";
    fireEvent.submit(form);

    // Wait for the timeout (simulated)
    await new Promise((resolve) => setTimeout(resolve, 2000));

    const successMessage = container.querySelector("#success-message");

    // Verify tabindex for programmatic focus
    expect(successMessage.getAttribute("tabindex")).toBe("-1");

    // Verify focus
    expect(dom.window.document.activeElement).toBe(successMessage);
  });
});
