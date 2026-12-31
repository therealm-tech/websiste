import { ArrowRight, Cloud, Shield, Zap } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";

const Hero = () => {
  const { t } = useTranslation();

  const highlights = [
    { icon: Cloud, key: "cloudOnPremise" },
    { icon: Shield, key: "securityFirst" },
    { icon: Zap, key: "optimizedCiCd" },
  ] as const;

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden pt-32 pb-20 md:pt-24">
      <div className="hero-backdrop absolute inset-0" aria-hidden="true" />

      <div className="container relative z-10 mx-auto max-w-7xl px-4 text-center">
        <div className="mx-auto max-w-4xl animate-fade-in">
          <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl md:text-7xl">
            {t("hero.title")}
            <span className="gradient-text block">
              {t("hero.titleHighlight")}
            </span>
          </h1>

          <p className="mx-auto mb-10 max-w-3xl text-lg text-foreground/80 md:text-2xl">
            {t("hero.description")}
          </p>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button variant="hero" size="lg" asChild>
              <a href="#contact">
                {t("hero.cta.primary")}
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a href="#services">{t("hero.cta.secondary")}</a>
            </Button>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
            {highlights.map(({ icon: Icon, key }) => (
              <div
                key={key}
                className="flex animate-scale-in flex-col items-center rounded-lg border border-border/60 bg-card/70 p-6 backdrop-blur-sm elegant-shadow"
              >
                <Icon className="mb-4 h-12 w-12 text-primary" />
                <h2 className="mb-2 text-lg font-semibold">
                  {t(`hero.${key}.title`)}
                </h2>
                <p className="text-center text-foreground/80">
                  {t(`hero.${key}.description`)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
