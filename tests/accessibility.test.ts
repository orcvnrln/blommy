import { describe, it, expect, beforeEach } from "vitest";
import fs from "fs";
import path from "path";
import { getByLabelText, fireEvent } from "@testing-library/dom";
import { JSDOM } from "jsdom";

describe("Accessibility checks", () => {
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

  it("moves focus to success message after submission", async () => {
    const form = container.querySelector("form");
    const input = getByLabelText(container, "Email address");

    input.value = "test@example.com";
    fireEvent.submit(form);

    // Wait for async operation (800ms in source)
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const successMessage = container.querySelector("#success-message");

    // Check if the success message is focused
    expect(dom.window.document.activeElement).toBe(successMessage);
  });
});
