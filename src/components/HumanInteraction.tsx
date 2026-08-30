import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, Users, MessageCircle, Coffee, Handshake, Brain } from "lucide-react";
import { useTranslation } from "react-i18next";

const HumanInteraction = () => {
  const { t } = useTranslation();

  const principles = [
    {
      icon: Heart,
      title: t('humanInteraction.principles.empathy.title'),
      description: t('humanInteraction.principles.empathy.description')
    },
    {
      icon: MessageCircle,
      title: t('humanInteraction.principles.communication.title'),
      description: t('humanInteraction.principles.communication.description')
    },
    {
      icon: Handshake,
      title: t('humanInteraction.principles.collaboration.title'),
      description: t('humanInteraction.principles.collaboration.description')
    },
    {
      icon: Brain,
      title: t('humanInteraction.principles.creativity.title'),
      description: t('humanInteraction.principles.creativity.description')
    }
  ];

  return (
    <section id="human-interaction" className="py-20 bg-gradient-section section-separator">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            {t('humanInteraction.title')}
          </h2>
          <p className="text-xl text-foreground/80 max-w-4xl mx-auto mb-8">
            {t('humanInteraction.description')}
          </p>
          <div className="bg-primary/5 border border-primary/10 rounded-2xl p-8 max-w-5xl mx-auto">
            <div className="flex items-center justify-center mb-6">
              <div className="p-4 rounded-lg bg-primary/10">
                <Users className="h-8 w-8 text-primary" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-primary mb-4">
              {t('humanInteraction.aiEra.title')}
            </h3>
            <p className="text-lg text-foreground/90">
              {t('humanInteraction.aiEra.description')}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {principles.map((principle, index) => (
            <Card
              key={index}
              className="elegant-shadow hover-scale cursor-pointer transition-all duration-300 hover:bg-card/80"
            >
              <CardHeader>
                <div className="flex items-center space-x-4 mb-4">
                  <div className="p-3 rounded-lg bg-primary/10">
                    <principle.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{principle.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base text-foreground/80">
                  {principle.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Human-Centered Tech Approach */}
        <div className="bg-card rounded-2xl p-8 elegant-shadow">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold mb-4">{t('humanInteraction.approach.title')}</h3>
            <p className="text-foreground/80 max-w-3xl mx-auto">
              {t('humanInteraction.approach.description')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 rounded-lg bg-gradient-to-br from-primary/5 to-accent/5 border border-primary/10">
              <div className="flex items-center justify-center mb-4">
                <Coffee className="h-8 w-8 text-primary" />
              </div>
              <h4 className="text-lg font-semibold mb-3 text-primary">
                {t('humanInteraction.approach.personalTouch.title')}
              </h4>
              <p className="text-foreground/80 text-sm">
                {t('humanInteraction.approach.personalTouch.description')}
              </p>
            </div>

            <div className="text-center p-6 rounded-lg bg-gradient-to-br from-accent/5 to-primary/5 border border-accent/10">
              <div className="flex items-center justify-center mb-4">
                <Users className="h-8 w-8 text-accent" />
              </div>
              <h4 className="text-lg font-semibold mb-3 text-primary">
                {t('humanInteraction.approach.teamWork.title')}
              </h4>
              <p className="text-foreground/80 text-sm">
                {t('humanInteraction.approach.teamWork.description')}
              </p>
            </div>

            <div className="text-center p-6 rounded-lg bg-gradient-to-br from-primary/5 to-accent/5 border border-primary/10">
              <div className="flex items-center justify-center mb-4">
                <Heart className="h-8 w-8 text-primary" />
              </div>
              <h4 className="text-lg font-semibold mb-3 text-primary">
                {t('humanInteraction.approach.empathyFirst.title')}
              </h4>
              <p className="text-foreground/80 text-sm">
                {t('humanInteraction.approach.empathyFirst.description')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HumanInteraction;
