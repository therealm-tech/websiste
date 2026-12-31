import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import "@/i18n/config";
import i18n from "@/i18n/config";
import { LanguageProvider, useLanguage } from "./LanguageContext";

const Probe = () => {
  const { currentLanguage, changeLanguage } = useLanguage();
  return (
    <button
      type="button"
      onClick={() => changeLanguage(currentLanguage === "en" ? "fr" : "en")}
    >
      {currentLanguage}
    </button>
  );
};

describe("<LanguageProvider />", () => {
  beforeEach(async () => {
    window.localStorage.clear();
    await i18n.changeLanguage("en");
  });

  afterEach(() => {
    window.localStorage.clear();
  });

  it("remembers the reader's choice across page loads", async () => {
    render(
      <LanguageProvider>
        <Probe />
      </LanguageProvider>,
    );

    await userEvent.click(screen.getByRole("button"));

    expect(screen.getByRole("button")).toHaveTextContent("fr");
    expect(window.localStorage.getItem("therealm.language")).toBe("fr");
  });

  it("keeps the document language in step with the switch", async () => {
    render(
      <LanguageProvider>
        <Probe />
      </LanguageProvider>,
    );
    expect(document.documentElement.lang).toBe("en");

    await userEvent.click(screen.getByRole("button"));

    expect(document.documentElement.lang).toBe("fr");
  });
});
