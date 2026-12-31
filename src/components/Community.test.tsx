import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import "@/i18n/config";
import Community from "./Community";

const openSource = () =>
  within(screen.getByRole("region", { name: /Open Source/i }));

describe("<Community />", () => {
  it("lists the open source projects in order", () => {
    render(<Community />);

    const headings = openSource()
      .getAllByRole("heading", { level: 4 })
      .map((heading) => heading.textContent);

    expect(headings).toEqual(["oas2mcp", "FerrisKey", "pollen"]);
  });

  it("points each project at its repository", () => {
    render(<Community />);

    const repositories = openSource()
      .getAllByRole("link", { name: /GitHub/ })
      .map((link) => link.getAttribute("href"));

    expect(repositories).toEqual([
      "https://github.com/therealm-tech/oas2mcp",
      "https://github.com/ferriskey/ferriskey",
      "https://github.com/groupbees/pollen",
    ]);
  });

  it("points each project at its website", () => {
    render(<Community />);

    const websites = openSource()
      .getAllByRole("link", { name: "Visit project" })
      .map((link) => link.getAttribute("href"));

    expect(websites).toEqual([
      "https://oas2mcp.therealm.tech/",
      "https://ferriskey.rs/",
      "https://groupbees.github.io/pollen/",
    ]);
  });

  it("shows each sponsored conference with its logo and its website", () => {
    render(<Community />);

    const region = screen.getByRole("region", { name: "Conferences" });
    const conferences = within(region)
      .getAllByRole("heading", { level: 4 })
      .map((heading) => heading.textContent);
    const logos = [...region.querySelectorAll("img")].map((logo) =>
      logo.getAttribute("src"),
    );
    const websites = within(region)
      .getAllByRole("link")
      .map((link) => link.getAttribute("href"));

    expect(conferences).toEqual(["SunnyTech", "Polycloud"]);
    expect(logos).toEqual([
      "/images/sunnytech-logo.svg",
      "/images/polycloud-logo.svg",
    ]);
    expect(websites).toEqual([
      "https://sunny-tech.io/",
      "https://polycloud.fr/",
    ]);
  });

  it("shows every project under its own logo", () => {
    render(<Community />);

    const region = screen.getByRole("region", { name: /Open Source/i });

    expect(
      [...region.querySelectorAll("img")].map((logo) =>
        logo.getAttribute("src"),
      ),
    ).toEqual([
      "/images/oas2mcp-logo.svg",
      "/images/ferriskey-logo.svg",
      "/images/pollen-logo.svg",
    ]);
  });

  it("opens every outbound link safely", () => {
    render(<Community />);

    for (const link of screen.getAllByRole("link")) {
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", expect.stringContaining("noopener"));
    }
  });
});
