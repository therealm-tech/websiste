import { Menu, X } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Github, Linkedin } from "@/components/BrandIcons";
import { Button } from "@/components/ui/button";
import LanguageSwitcher from "./LanguageSwitcher";
import ThemeToggle from "./ThemeToggle";

const navItems = [
  { href: "#services", key: "header.services" },
  { href: "#deployment", key: "header.deployment" },
  { href: "#values", key: "header.values" },
  { href: "#human-interaction", key: "header.humanInteraction" },
  { href: "#community", key: "header.community" },
];

const socialLinks = [
  {
    href: "https://www.linkedin.com/company/therealm-tech",
    label: "LinkedIn",
    icon: Linkedin,
  },
  { href: "https://github.com/therealm-tech", label: "GitHub", icon: Github },
];

const Header = () => {
  const { t } = useTranslation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 border-b border-border backdrop-blur-xs ${
        // The open panel sits over page content, and a translucent one lets the
        // hero text read straight through the menu.
        isMobileMenuOpen ? "bg-background" : "bg-background/95"
      }`}
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <a
            href="#top"
            className="flex items-center space-x-3"
            aria-label="THEREALM"
          >
            <img src="/images/therealm-mark.svg" alt="" className="h-8 w-8" />
            <span className="text-xl font-bold gradient-text">THEREALM</span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center space-x-6">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-foreground/80 hover:text-primary transition-colors"
              >
                {t(item.key)}
              </a>
            ))}

            <div className="flex items-center space-x-4 border-l border-border pl-6">
              {socialLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground/80 hover:text-primary transition-colors shrink-0"
                  aria-label={link.label}
                >
                  <link.icon className="h-5 w-5" />
                </a>
              ))}

              <div className="h-4 w-px bg-border"></div>

              <ThemeToggle />

              <div className="shrink-0">
                <LanguageSwitcher />
              </div>

              <Button asChild variant="cta" size="sm" className="shrink-0">
                <a href="#contact">{t("header.contactUs")}</a>
              </Button>
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="sm"
            className="xl:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label={t("header.menu")}
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <nav
            id="mobile-menu"
            className="xl:hidden mt-4 pt-4 border-t border-border"
          >
            <div className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-foreground/80 hover:text-primary transition-colors py-2"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {t(item.key)}
                </a>
              ))}

              <div className="flex items-center space-x-4 py-2">
                {socialLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground/80 hover:text-primary transition-colors"
                    aria-label={link.label}
                  >
                    <link.icon className="h-5 w-5" />
                  </a>
                ))}
                <div className="h-4 w-px bg-border"></div>
                <ThemeToggle />
                <LanguageSwitcher />
              </div>

              <Button
                asChild
                variant="cta"
                size="sm"
                className="w-full"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <a href="#contact">{t("header.contactUs")}</a>
              </Button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
