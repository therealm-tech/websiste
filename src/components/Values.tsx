import { Leaf, Lightbulb, ShieldCheck, Target } from "lucide-react";
import { useTranslation } from "react-i18next";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const values = [
  { key: "excellence", icon: Target },
  { key: "sustainability", icon: Leaf },
  { key: "reliability", icon: ShieldCheck },
  { key: "innovation", icon: Lightbulb },
] as const;

const Values = () => {
  const { t } = useTranslation();

  return (
    <section id="values" className="py-20 bg-gradient-alt section-separator">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            {t("values.title")}
          </h2>
          <p className="text-xl text-foreground/80 max-w-3xl mx-auto">
            {t("values.description")}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {values.map(({ key, icon: Icon }) => (
            <Card key={key} className="text-center elegant-shadow">
              <CardHeader>
                <div className="mx-auto p-4 rounded-full bg-primary/10 w-fit mb-4">
                  <Icon className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-2xl mb-2">
                  {t(`values.${key}.title`)}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base text-foreground/80">
                  {t(`values.${key}.description`)}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Values;
