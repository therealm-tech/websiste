import {
  Brain,
  Coffee,
  Handshake,
  Heart,
  MessageCircle,
  Users,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const principles = [
  { key: "empathy", icon: Heart },
  { key: "communication", icon: MessageCircle },
  { key: "collaboration", icon: Handshake },
  { key: "creativity", icon: Brain },
] as const;

const approach = [
  { key: "humansWithAi", icon: Coffee },
  { key: "teamWork", icon: Users },
  { key: "empathyFirst", icon: Heart },
] as const;

const HumanInteraction = () => {
  const { t } = useTranslation();

  return (
    <section
      id="human-interaction"
      className="py-20 bg-gradient-section section-separator"
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            {t("humanInteraction.title")}
          </h2>
          <p className="text-xl text-foreground/80 max-w-4xl mx-auto mb-8">
            {t("humanInteraction.description")}
          </p>
          <div className="bg-primary/5 border border-primary/10 rounded-2xl p-8 max-w-5xl mx-auto">
            <div className="flex items-center justify-center mb-6">
              <div className="p-4 rounded-lg bg-primary/10">
                <Users className="h-8 w-8 text-primary" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-primary mb-4">
              {t("humanInteraction.aiEra.title")}
            </h3>
            <p className="text-lg text-foreground/90">
              {t("humanInteraction.aiEra.description")}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {principles.map(({ key, icon: Icon }) => (
            <Card key={key} className="elegant-shadow">
              <CardHeader>
                <div className="flex items-center space-x-4">
                  <div className="p-3 rounded-lg bg-primary/10 shrink-0">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">
                    {t(`humanInteraction.principles.${key}.title`)}
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base text-foreground/80">
                  {t(`humanInteraction.principles.${key}.description`)}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Human-Centred Tech Approach */}
        <div className="bg-card rounded-2xl p-8 elegant-shadow">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold mb-4">
              {t("humanInteraction.approach.title")}
            </h3>
            <p className="text-foreground/80 max-w-3xl mx-auto">
              {t("humanInteraction.approach.description")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {approach.map(({ key, icon: Icon }) => (
              <div
                key={key}
                className="text-center p-6 rounded-lg bg-gradient-to-br from-primary/5 to-accent/5 border border-primary/10"
              >
                <div className="flex items-center justify-center mb-4">
                  <Icon className="h-8 w-8 text-primary" />
                </div>
                <h4 className="text-lg font-semibold mb-3 text-primary">
                  {t(`humanInteraction.approach.${key}.title`)}
                </h4>
                <p className="text-foreground/80 text-sm">
                  {t(`humanInteraction.approach.${key}.description`)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HumanInteraction;
