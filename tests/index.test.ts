import { describe, it, expect, beforeEach } from "vitest";
import fs from "fs";
import path from "path";
import {
  getByRole,
  getByLabelText,
  queryByText,
  fireEvent,
  waitFor,
} from "@testing-library/dom";
import { JSDOM } from "jsdom";

describe("index.html", () => {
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

  it("renders the coming soon card", () => {
    expect(queryByText(container, "Coming Soon")).toBeTruthy();
    expect(
      queryByText(
        container,
        "We're building something amazing. Get notified when we launch.",
      ),
    ).toBeTruthy();
  });

  it("has an accessible email input", () => {
    const input = getByLabelText(container, "Email address");
    expect(input).toBeTruthy();
    expect(input.getAttribute("type")).toBe("email");
    expect(input.hasAttribute("required")).toBe(true);
  });

  it("has an accessible submit button", () => {
    const button = getByRole(container, "button", { name: "Subscribe" });
    expect(button).toBeTruthy();
  });

  it("shows success message on submit", async () => {
    const form = container.querySelector("form");
    const input = getByLabelText(container, "Email address");
    const button = getByRole(container, "button", { name: "Subscribe" });

    input.value = "test@example.com";

    // Simulate submit
    fireEvent.submit(form);

    // Initial state: button disabled
    expect(button.disabled).toBe(true);

    // Wait for async operation
    // Note: Since JSDOM setTimeout handling can be tricky in tests without timers setup,
    // we might need to use vitest fake timers or just wait.
    // But JSDOM inside vitest usually runs scripts.

    // We need to wait for the setTimeout in the script to fire.
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const successMessage = container.querySelector("#success-message");
    expect(successMessage.getAttribute("aria-hidden")).toBe("false");
    expect(queryByText(container, "You're on the list!")).toBeTruthy();

    // Form should be hidden
    expect(form.style.display).toBe("none");
  });

  it("shows accessible loading state and manages focus", async () => {
    const form = container.querySelector("form");
    const input = getByLabelText(container, "Email address");
    const button = getByRole(container, "button", { name: "Subscribe" });

    input.value = "test@example.com";

    // Simulate submit
    fireEvent.submit(form);

    // Verify loading state
    expect(button.disabled).toBe(true);
    expect(button.querySelector(".spinner")).toBeTruthy();
    expect(button.getAttribute("aria-label")).toBe("Submitting...");

    // Wait for success state
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Verify focus management
    expect(dom.window.document.activeElement.id).toBe("success-message");
  });
});
