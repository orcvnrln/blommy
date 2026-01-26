import { describe, it, expect, beforeEach } from "vitest";
import fs from "fs";
import path from "path";
import { getByRole, getByLabelText, fireEvent } from "@testing-library/dom";
import { JSDOM } from "jsdom";

describe("UX Loading State", () => {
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
    const input = getByLabelText(container, "Email address");
    const button = getByRole(container, "button", { name: "Subscribe" });

    input.value = "test@example.com";

    // Simulate submit
    fireEvent.submit(form);

    // Verify loading state immediately after submit
    expect(button.disabled).toBe(true);
    expect(button.getAttribute("aria-label")).toBe("Submitting...");

    // Check for spinner
    const spinner = button.querySelector(".spinner");
    expect(spinner).toBeTruthy();

    // Wait for the process to complete (simulating API call)
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Verify success state
    const successMessage = container.querySelector("#success-message");
    expect(successMessage.getAttribute("aria-hidden")).toBe("false");
  });
});
