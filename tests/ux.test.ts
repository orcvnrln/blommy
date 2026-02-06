import { describe, it, expect, beforeEach } from "vitest";
import fs from "fs";
import path from "path";
import {
  getByRole,
  getByLabelText,
  fireEvent,
} from "@testing-library/dom";
import { JSDOM } from "jsdom";

describe("UX Improvements", () => {
  let dom;
  let container;

  beforeEach(() => {
    const html = fs.readFileSync(
      path.resolve(__dirname, "../index.html"),
      "utf8",
    );
    // runScripts: "dangerously" is needed to execute the embedded script in index.html
    dom = new JSDOM(html, { runScripts: "dangerously", resources: "usable" });
    container = dom.window.document.body;
  });

  it("shows a spinner and updates aria-label while submitting", async () => {
    const form = container.querySelector("form");
    const input = getByLabelText(container, "Email address");
    const button = getByRole(container, "button", { name: "Subscribe" });

    input.value = "test@example.com";

    // Simulate submit
    fireEvent.submit(form);

    // Assert loading state
    expect(button.getAttribute("aria-label")).toBe("Submitting...");
    expect(button.innerHTML).toContain('class="spinner"');
    expect(button.disabled).toBe(true);
  });

  it("manages focus correctly on success", async () => {
    const form = container.querySelector("form");
    const input = getByLabelText(container, "Email address");

    input.value = "test@example.com";
    fireEvent.submit(form);

    // Wait for async operation (simulated API call)
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const successMessage = container.querySelector("#success-message");

    // Check tabindex was added
    expect(successMessage.getAttribute("tabindex")).toBe("-1");

    // Check focus is on the success message
    // Note: in JSDOM, we check activeElement on the document
    expect(dom.window.document.activeElement).toBe(successMessage);
  });
});
