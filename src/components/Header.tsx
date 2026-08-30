
import { Button } from "@/components/ui/button";
import { Linkedin, Github, Menu, X } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useState } from "react";
import LanguageSwitcher from "./LanguageSwitcher";

const Header = () => {
  const { t } = useTranslation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <img
              src="/lovable-uploads/669d0bba-484a-475f-852a-dd8010a68a93.png"
              alt="THEREALM"
              className="h-8 w-8"
            />
            <span className="text-xl font-bold gradient-text">THEREALM</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <a href="#services" className="text-foreground/80 hover:text-primary transition-colors">
              {t('header.services')}
            </a>
            <a href="#values" className="text-foreground/80 hover:text-primary transition-colors">
              {t('header.values')}
            </a>
            <a href="#human-interaction" className="text-foreground/80 hover:text-primary transition-colors">
              {t('header.humanInteraction')}
            </a>
            <a href="#community" className="text-foreground/80 hover:text-primary transition-colors">
              {t('header.community')}
            </a>

            <div className="flex items-center space-x-4 border-l border-border pl-6">
              <a
                href="https://www.linkedin.com/company/therealm-tech"
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground/80 hover:text-primary transition-colors shrink-0"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="https://github.com/therealm-tech"
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground/80 hover:text-primary transition-colors shrink-0"
                aria-label="GitHub"
              >
                <Github className="h-5 w-5" />
              </a>

              <div className="h-4 w-px bg-border"></div>

              <div className="shrink-0">
                <LanguageSwitcher />
              </div>

              <a href="#contact" className="shrink-0">
                <Button variant="cta" size="sm">
                  {t('header.contactUs')}
                </Button>
              </a>
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle mobile menu"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <nav className="md:hidden mt-4 pt-4 border-t border-border">
            <div className="flex flex-col space-y-4">
              <a
                href="#services"
                className="text-foreground/80 hover:text-primary transition-colors py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {t('header.services')}
              </a>
              <a
                href="#values"
                className="text-foreground/80 hover:text-primary transition-colors py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {t('header.values')}
              </a>
              <a
                href="#human-interaction"
                className="text-foreground/80 hover:text-primary transition-colors py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {t('header.humanInteraction')}
              </a>
              <a
                href="#community"
                className="text-foreground/80 hover:text-primary transition-colors py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {t('header.community')}
              </a>

              <div className="flex items-center space-x-4 py-2">
                <a
                  href="https://www.linkedin.com/company/therealm-tech"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground/80 hover:text-primary transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
                <a
                  href="https://github.com/therealm-tech"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground/80 hover:text-primary transition-colors"
                  aria-label="GitHub"
                >
                  <Github className="h-5 w-5" />
                </a>
                <div className="h-4 w-px bg-border"></div>
                <LanguageSwitcher />
              </div>

              <a href="#contact" onClick={() => setIsMobileMenuOpen(false)}>
                <Button variant="cta" size="sm" className="w-full">
                  {t('header.contactUs')}
                </Button>
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
