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

  it("shows spinner and updates aria-label during loading", () => {
    const form = container.querySelector("form");
    const input = getByLabelText(container, "Email address");
    const button = getByRole(container, "button", { name: "Subscribe" });

    input.value = "test@example.com";
    fireEvent.submit(form);

    // Check loading state
    expect(button.disabled).toBe(true);
    expect(button.querySelector(".spinner")).toBeTruthy();
    expect(button.getAttribute("aria-label")).toBe("Submitting...");
  });

  it("manages focus correctly after success", async () => {
    const form = container.querySelector("form");
    const input = getByLabelText(container, "Email address");

    input.value = "test@example.com";
    fireEvent.submit(form);

    // Wait for timeout
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const successMessage = container.querySelector("#success-message");
    expect(successMessage.getAttribute("tabindex")).toBe("-1");
    expect(dom.window.document.activeElement).toBe(successMessage);
  });
});
