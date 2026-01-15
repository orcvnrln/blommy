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

  it("manages focus correctly when success message is shown", async () => {
    const form = container.querySelector("form");
    const input = getByLabelText(container, "Email address");
    input.value = "test@example.com";

    fireEvent.submit(form);

    // Wait for the async operation (800ms in source)
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const successMessage = container.querySelector("#success-message");

    // Check if success message has tabindex -1
    expect(successMessage.getAttribute("tabindex")).toBe("-1");

    // Check if it received focus
    expect(dom.window.document.activeElement).toBe(successMessage);
  });

  it("shows an accessible loading spinner", () => {
    const form = container.querySelector("form");
    const button = getByRole(container, "button", { name: "Subscribe" });
    const input = getByLabelText(container, "Email address");
    input.value = "test@example.com";

    fireEvent.submit(form);

    // Button should be disabled
    expect(button.disabled).toBe(true);

    // Should have updated aria-label
    expect(button.getAttribute("aria-label")).toBe("Submitting...");

    // Should contain a spinner element (we'll look for a class 'spinner')
    const spinner = button.querySelector(".spinner");
    expect(spinner).toBeTruthy();
  });
});
