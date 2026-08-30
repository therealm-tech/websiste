import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Leaf, BookOpen, Users, Target } from "lucide-react";
import { useTranslation } from "react-i18next";

const Values = () => {
  const { t } = useTranslation();

  const values = [
    {
      icon: Target,
      title: t('values.excellence.title'),
      description: t('values.excellence.description')
    },
    {
      icon: Leaf,
      title: t('values.sustainability.title'),
      description: t('values.sustainability.description')
    },
    {
      icon: BookOpen,
      title: t('values.reliability.title'),
      description: t('values.reliability.description')
    },
    {
      icon: Users,
      title: t('values.innovation.title'),
      description: t('values.innovation.description')
    }
  ];

  return (
    <section id="values" className="py-20 bg-gradient-alt section-separator">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            {t('values.title')}
          </h2>
          <p className="text-xl text-foreground/80 max-w-3xl mx-auto">
            {t('values.description')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {values.map((value, index) => (
            <Card
              key={index}
              className="text-center elegant-shadow"
            >
              <CardHeader>
                <div className="mx-auto p-4 rounded-full bg-primary/10 w-fit mb-4">
                  <value.icon className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-2xl mb-2">{value.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base text-foreground/80">
                  {value.description}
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
