import { Button } from "@/components/ui/button";
import { ArrowRight, Cloud, Shield, Zap } from "lucide-react";
import { useTranslation } from "react-i18next";

const Hero = () => {
  const { t } = useTranslation();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-32 md:pt-0">
      {/* Background Image with Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(/lovable-uploads/9c1026ca-97ef-4268-b11e-72a59e05d245.png)` }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-background/90 via-background/70 to-primary/20"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center max-w-7xl">
        <div className="max-w-4xl mx-auto animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            {t('hero.title')}
            <span className="gradient-text block">{t('hero.titleHighlight')}</span>
          </h1>

          <p className="text-xl md:text-2xl text-foreground/80 mb-8 max-w-3xl mx-auto">
            {t('hero.description')}
          </p>

          {/* Key Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="flex flex-col items-center p-6 rounded-lg bg-card/50 backdrop-blur-sm elegant-shadow animate-scale-in">
              <Cloud className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-lg font-semibold mb-2">{t('hero.cloudOnPremise.title')}</h3>
              <p className="text-center text-foreground/80">
                {t('hero.cloudOnPremise.description')}
              </p>
            </div>

            <div className="flex flex-col items-center p-6 rounded-lg bg-card/50 backdrop-blur-sm elegant-shadow animate-scale-in">
              <Shield className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-lg font-semibold mb-2">{t('hero.securityFirst.title')}</h3>
              <p className="text-center text-foreground/80">
                {t('hero.securityFirst.description')}
              </p>
            </div>

            <div className="flex flex-col items-center p-6 rounded-lg bg-card/50 backdrop-blur-sm elegant-shadow animate-scale-in">
              <Zap className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-lg font-semibold mb-2">{t('hero.optimizedCiCd.title')}</h3>
              <p className="text-center text-foreground/80">
                {t('hero.optimizedCiCd.description')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
