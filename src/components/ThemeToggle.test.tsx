import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ThemeProvider } from "next-themes";
import { afterEach, describe, expect, it } from "vitest";
import "@/i18n/config";
import ThemeToggle from "./ThemeToggle";

const renderToggle = () =>
  render(
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <ThemeToggle />
    </ThemeProvider>,
  );

afterEach(() => {
  document.documentElement.className = "";
  window.localStorage.clear();
});

describe("<ThemeToggle />", () => {
  it("switches the document to the dark theme and back", async () => {
    renderToggle();

    await userEvent.click(screen.getByRole("button"));
    expect(document.documentElement).toHaveClass("dark");

    await userEvent.click(screen.getByRole("button"));
    expect(document.documentElement).not.toHaveClass("dark");
  });

  it("remembers the choice", async () => {
    renderToggle();

    await userEvent.click(screen.getByRole("button"));

    expect(window.localStorage.getItem("theme")).toBe("dark");
  });

  it("names the theme it would switch to", async () => {
    renderToggle();

    expect(
      screen.getByRole("button", { name: /dark theme/i }),
    ).toBeInTheDocument();

    await userEvent.click(screen.getByRole("button"));

    expect(
      screen.getByRole("button", { name: /light theme/i }),
    ).toBeInTheDocument();
  });
});
