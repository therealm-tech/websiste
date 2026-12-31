import { DollarSign, GitBranch, Monitor, Server } from "lucide-react";
import { useTranslation } from "react-i18next";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const services = [
  { key: "infrastructureManagement", icon: Server },
  { key: "cicdOptimization", icon: GitBranch },
  { key: "observability", icon: Monitor },
  { key: "costOptimization", icon: DollarSign },
] as const;

const Services = () => {
  const { t } = useTranslation();

  return (
    <section
      id="services"
      className="py-20 bg-gradient-section section-separator"
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            {t("services.title")}
          </h2>
          <p className="text-xl text-foreground/80 max-w-3xl mx-auto">
            {t("services.description")}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map(({ key, icon: Icon }) => (
            <Card key={key} className="elegant-shadow">
              <CardHeader>
                <div className="flex items-center space-x-4 mb-4">
                  <div className="p-3 rounded-lg bg-primary/10 shrink-0">
                    <Icon className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="text-2xl">
                    {t(`services.${key}.title`)}
                  </CardTitle>
                </div>
                <CardDescription className="text-base">
                  {t(`services.${key}.description`)}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {(
                    t(`services.${key}.features`, {
                      returnObjects: true,
                    }) as string[]
                  ).map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center text-foreground/80"
                    >
                      <div className="w-2 h-2 bg-primary rounded-full mr-3 flex-shrink-0"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
