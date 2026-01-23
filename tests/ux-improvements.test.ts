import { describe, it, expect, beforeEach } from "vitest";
import fs from "fs";
import path from "path";
import { getByRole, fireEvent, waitFor } from "@testing-library/dom";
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

    // Set globals for testing-library to work correctly
    global.document = dom.window.document;
    global.window = dom.window;
  });

  it("shows a spinner and updates aria-label on submit", async () => {
    const form = container.querySelector("form");
    const button = getByRole(container, "button", { name: "Subscribe" });
    // Use getByRole for input as well, or querySelector if label association is tricky in jsdom without layout
    // existing test used getByLabelText. let's use querySelector for simplicity/robustness if needed
    // but getByRole('textbox', {name: ...}) is better accessibility check.
    const input = container.querySelector("#email");

    input.value = "test@example.com";

    // Simulate submit
    fireEvent.submit(form);

    // Check for spinner class
    await waitFor(() => {
      const spinner = container.querySelector(".spinner");
      expect(spinner).toBeTruthy();
    });

    // Check for updated aria-label
    // Note: getByRole might fail to find the button if the name changed?
    // No, we have the reference `button`.
    expect(button.getAttribute("aria-label")).toBe("Submitting...");

    // Check that button is disabled
    expect(button.disabled).toBe(true);
  });
});
