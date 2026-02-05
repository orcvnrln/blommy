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

  it("shows spinner and success message on submit", async () => {
    const form = container.querySelector("form");
    const input = getByLabelText(container, "Email address");
    const button = getByRole(container, "button", { name: "Subscribe" });

    input.value = "test@example.com";

    // Simulate submit
    fireEvent.submit(form);

    // Assert loading state
    expect(button.disabled).toBe(true);
    // Button label should change
    expect(button.getAttribute("aria-label")).toBe("Submitting...");
    // Button should contain spinner
    expect(container.querySelector(".spinner")).toBeTruthy();

    // Wait for async operation
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const successMessage = container.querySelector("#success-message");
    expect(successMessage.getAttribute("aria-hidden")).toBe("false");
    expect(queryByText(container, "You're on the list!")).toBeTruthy();

    // Form should be hidden
    expect(form.style.display).toBe("none");

    // Success message should be focused
    expect(dom.window.document.activeElement).toBe(successMessage);
  });
});
