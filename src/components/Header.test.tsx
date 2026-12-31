import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ThemeProvider } from "next-themes";
import { describe, expect, it } from "vitest";
import { LanguageProvider } from "@/contexts/LanguageContext";
import "@/i18n/config";
import Header from "./Header";

describe("Header", () => {
  it("closes the mobile menu when the contact link is followed", async () => {
    const user = userEvent.setup();
    render(
      <ThemeProvider attribute="class">
        <LanguageProvider>
          <Header />
        </LanguageProvider>
      </ThemeProvider>,
    );
    const toggle = screen.getByRole("button", { name: "Menu" });
    await user.click(toggle);
    const menu = document.getElementById("mobile-menu") as HTMLElement;

    await user.click(within(menu).getByRole("link", { name: /contact/i }));

    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(menu).not.toBeInTheDocument();
  });
});
