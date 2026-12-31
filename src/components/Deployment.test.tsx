import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import "@/i18n/config";
import Deployment from "./Deployment";

describe("<Deployment />", () => {
  it("links to the spec and its repository", () => {
    render(<Deployment />);

    const links = screen
      .getAllByRole("link")
      .map((link) => [link.textContent, link.getAttribute("href")]);

    expect(links).toEqual([
      [
        "Read the spec",
        "https://github.com/therealm-tech/layout-spec/blob/main/SPEC.md",
      ],
      ["View on GitHub", "https://github.com/therealm-tech/layout-spec"],
    ]);
  });

  it("opens every outbound link safely", () => {
    render(<Deployment />);

    for (const link of screen.getAllByRole("link")) {
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", expect.stringContaining("noopener"));
    }
  });
});
