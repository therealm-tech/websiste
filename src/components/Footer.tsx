import { Linkedin, Github } from "lucide-react";
import { useTranslation } from "react-i18next";

const Footer = () => {
  const { t } = useTranslation();

  return <footer className="bg-card border-t border-border py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <img src="/lovable-uploads/669d0bba-484a-475f-852a-dd8010a68a93.png" alt="THEREALM" className="h-8 w-8" />
              <span className="text-xl font-bold gradient-text">THEREALM</span>
            </div>
            <p className="text-foreground/80 mb-4 max-w-md">
              {t('footer.tagline')}
            </p>
            <p className="text-sm text-foreground/60">
              {t('footer.location')}
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4">{t('footer.services')}</h4>
            <ul className="space-y-2 text-sm text-foreground/80">
              <li><a href="#services" className="hover:text-primary transition-colors">{t('footer.servicesList.infrastructure')}</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors">{t('footer.servicesList.cicdOptimization')}</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors">{t('footer.servicesList.observability')}</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors">{t('footer.servicesList.costOptimization')}</a></li>
            </ul>
          </div>

          {/* Community */}
          <div>
            <h4 className="font-semibold mb-4">{t('footer.community')}</h4>
            <ul className="space-y-2 text-sm text-foreground/80">
              <li><a href="https://sunny-tech.io/" className="hover:text-primary transition-colors">SunnyTech</a></li>
              <li><a href="https://www.medtech-ia.com/" className="hover:text-primary transition-colors">MedTech AI</a></li>
              <li><a href="https://ferriskey.rs/" className="hover:text-primary transition-colors">Ferriskey</a></li>
              <li><a href="https://github.com/therealm-tech/simple-kube-controller" className="hover:text-primary transition-colors">Simple Kube Controller</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-foreground/60">© 2025 THEREALM. {t('footer.allRightsReserved')}</p>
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
    </footer>;
};
export default Footer;
