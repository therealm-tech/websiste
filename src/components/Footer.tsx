import { useTranslation } from "react-i18next";
import { Github, Linkedin } from "@/components/BrandIcons";

const communityLinks = [
  { label: "SunnyTech", href: "https://sunny-tech.io/" },
  { label: "Polycloud", href: "https://polycloud.fr/" },
  { label: "oas2mcp", href: "https://github.com/therealm-tech/oas2mcp" },
  { label: "FerrisKey", href: "https://ferriskey.rs/" },
  { label: "pollen", href: "https://groupbees.github.io/pollen/" },
  {
    label: "Layout Spec",
    href: "https://github.com/therealm-tech/layout-spec",
  },
  { label: "trlctl", href: "https://trlctl.therealm.tech" },
];

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="bg-card border-t border-border py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <img src="/images/therealm-mark.svg" alt="" className="h-8 w-8" />
              <span className="text-xl font-bold gradient-text">THEREALM</span>
            </div>
            <p className="text-foreground/80 mb-4 max-w-md">
              {t("footer.tagline")}
            </p>
            <p className="text-sm text-foreground/60">{t("footer.location")}</p>
          </div>

          {/* Services */}
          <div>
            <h2 className="font-semibold mb-4">{t("footer.services")}</h2>
            <ul className="space-y-2 text-sm text-foreground/80">
              <li>
                <a
                  href="#services"
                  className="hover:text-primary transition-colors"
                >
                  {t("footer.servicesList.infrastructure")}
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="hover:text-primary transition-colors"
                >
                  {t("footer.servicesList.cicdOptimization")}
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="hover:text-primary transition-colors"
                >
                  {t("footer.servicesList.observability")}
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="hover:text-primary transition-colors"
                >
                  {t("footer.servicesList.costOptimization")}
                </a>
              </li>
            </ul>
          </div>

          {/* Community */}
          <div>
            <h2 className="font-semibold mb-4">{t("footer.community")}</h2>
            <ul className="space-y-2 text-sm text-foreground/80">
              {communityLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-foreground/60">
            © {new Date().getFullYear()} THEREALM.{" "}
            {t("footer.allRightsReserved")}
          </p>
          <div className="flex items-center space-x-4 mt-4 md:mt-0">
            <a
              href="https://www.linkedin.com/company/therealm-tech"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground/60 hover:text-primary transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a
              href="https://github.com/therealm-tech"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground/60 hover:text-primary transition-colors"
              aria-label="GitHub"
            >
              <Github className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
