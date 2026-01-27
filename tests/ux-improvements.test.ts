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

  it("shows a spinner and updates aria-label during submission", async () => {
    const form = container.querySelector("form");
    const button = getByRole(container, "button", { name: "Subscribe" });

    // Simulate submit
    fireEvent.submit(form);

    // Verify loading state
    expect(button.disabled).toBe(true);
    // Use getAttribute to check aria-label directly on the element
    expect(button.getAttribute("aria-label")).toBe("Submitting...");
    expect(container.querySelector(".spinner")).toBeTruthy();
  });

  it("moves focus to success message after submission", async () => {
    const form = container.querySelector("form");
    const input = getByLabelText(container, "Email address");
    input.value = "test@example.com";

    // Simulate submit
    fireEvent.submit(form);

    // Wait for async operation (simulated API)
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const successMessage = container.querySelector("#success-message");
    expect(successMessage.getAttribute("aria-hidden")).toBe("false");

    // Check focus
    expect(dom.window.document.activeElement).toBe(successMessage);
  });
});
