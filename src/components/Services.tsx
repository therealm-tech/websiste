import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Server, GitBranch, Monitor, DollarSign } from "lucide-react";
import { useTranslation } from "react-i18next";

const Services = () => {
  const { t } = useTranslation();

  const services = [
    {
      icon: Server,
      title: t('services.infrastructureManagement.title'),
      description: t('services.infrastructureManagement.description'),
      features: t('services.infrastructureManagement.features', { returnObjects: true }) as string[]
    },
    {
      icon: GitBranch,
      title: t('services.cicdOptimization.title'),
      description: t('services.cicdOptimization.description'),
      features: t('services.cicdOptimization.features', { returnObjects: true }) as string[]
    },
    {
      icon: Monitor,
      title: t('services.observability.title'),
      description: t('services.observability.description'),
      features: t('services.observability.features', { returnObjects: true }) as string[]
    },
    {
      icon: DollarSign,
      title: t('services.costOptimization.title'),
      description: t('services.costOptimization.description'),
      features: t('services.costOptimization.features', { returnObjects: true }) as string[]
    }
  ];

  return (
    <section id="services" className="py-20 bg-gradient-section section-separator">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            {t('services.title')}
          </h2>
          <p className="text-xl text-foreground/80 max-w-3xl mx-auto">
            {t('services.description')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <Card
              key={index}
              className="elegant-shadow"
            >
              <CardHeader>
                <div className="flex items-center space-x-4 mb-4">
                  <div className="p-3 rounded-lg bg-primary/10">
                    <service.icon className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="text-2xl">{service.title}</CardTitle>
                </div>
                <CardDescription className="text-base">
                  {service.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-foreground/80">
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
