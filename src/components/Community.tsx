import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mic, Calendar, Award, MapPin, Github, Code } from "lucide-react";
import { useTranslation } from "react-i18next";

const Community = () => {
  const { t } = useTranslation();

  const activities = [
    {
      icon: Mic,
      title: t('community.activities.educationalSpeaking.title'),
      description: t('community.activities.educationalSpeaking.description')
    },
    {
      icon: Award,
      title: t('community.activities.conferenceSponsorship.title'),
      description: t('community.activities.conferenceSponsorship.description')
    },
    {
      icon: Calendar,
      title: t('community.activities.meetupOrganization.title'),
      description: t('community.activities.meetupOrganization.description')
    },
    {
      icon: MapPin,
      title: t('community.activities.localEcosystem.title'),
      description: t('community.activities.localEcosystem.description')
    }
  ];

  return (
    <section id="community" className="py-20 bg-section-alt section-separator">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            {t('community.title')}
          </h2>
          <p className="text-xl text-foreground/80 max-w-3xl mx-auto">
            {t('community.description')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {activities.map((activity, index) => (
            <Card
              key={index}
              className="elegant-shadow"
            >
              <CardHeader>
                <div className="flex items-center space-x-4 mb-4">
                  <div className="p-3 rounded-lg bg-accent/10">
                    <activity.icon className="h-6 w-6 text-accent" />
                  </div>
                  <CardTitle className="text-xl">{activity.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base text-foreground/80">
                  {activity.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Conference Highlights */}
        <div className="bg-card rounded-2xl p-8 elegant-shadow">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold mb-4">{t('community.partnerships.title')}</h3>
            <p className="text-foreground/80">
              {t('community.partnerships.description')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div
              className="text-center p-6 rounded-lg bg-primary/5 border border-primary/10 hover-scale cursor-pointer transition-all duration-300 hover:bg-primary/10 hover:border-primary/20"
              onClick={() => window.open('https://sunny-tech.io/', '_blank')}
            >
              <h4 className="text-xl font-semibold mb-2 text-primary">SunnyTech</h4>
              <p className="text-foreground/80 mb-4">
                {t('community.partnerships.sunnytech.description')}
              </p>
              <Button variant="outline" size="sm" asChild>
                <a href="https://sunny-tech.io/" target="_blank" rel="noopener noreferrer">
                  {t('community.partnerships.sunnytech.visitWebsite')}
                </a>
              </Button>
            </div>

            <div
              className="text-center p-6 rounded-lg bg-primary/5 border border-primary/10 hover-scale cursor-pointer transition-all duration-300 hover:bg-primary/10 hover:border-primary/20"
              onClick={() => window.open('https://www.medtech-ia.com/', '_blank')}
            >
              <h4 className="text-xl font-semibold mb-2 text-primary">MedTech AI</h4>
              <p className="text-foreground/80 mb-4">
                {t('community.partnerships.medtechAi.description')}
              </p>
              <Button variant="outline" size="sm" asChild>
                <a href="https://www.medtech-ia.com/" target="_blank" rel="noopener noreferrer">
                  {t('community.partnerships.medtechAi.visitWebsite')}
                </a>
              </Button>
            </div>
          </div>
        </div>

        {/* Open Source Contributions */}
        <div className="bg-card rounded-2xl p-8 elegant-shadow mt-12">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold mb-4">{t('community.opensource.title')}</h3>
            <p className="text-foreground/80">
              {t('community.opensource.description')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <div
              className="flex flex-col h-full text-center p-8 rounded-lg bg-gradient-to-br from-primary/5 to-accent/5 border border-primary/10 hover-scale cursor-pointer transition-all duration-300 hover:from-primary/10 hover:to-accent/10 hover:border-primary/20"
              onClick={() => window.open('https://ferriskey.rs/', '_blank')}
            >
              <div className="flex items-center justify-center mb-6">
                <div className="p-4 rounded-lg bg-primary/10">
                  <Code className="h-8 w-8 text-primary" />
                </div>
              </div>

              <h4 className="text-2xl font-semibold mb-4 text-primary">Ferriskey</h4>
              <p className="text-foreground/80 mb-6 text-lg flex-grow">
                {t('community.opensource.ferriskey.description')}
              </p>

              <div className="flex items-center justify-center space-x-4 mt-auto">
                <Button variant="outline" size="sm" asChild>
                  <a href="https://ferriskey.rs/" target="_blank" rel="noopener noreferrer">
                    <Code className="h-4 w-4 mr-2" />
                    {t('community.opensource.ferriskey.visitProject')}
                  </a>
                </Button>
                <Button variant="outline" size="sm" asChild>
                  <a href="https://github.com/ferriskey/ferriskey" target="_blank" rel="noopener noreferrer">
                    <Github className="h-4 w-4 mr-2" />
                    {t('community.opensource.ferriskey.viewGithub')}
                  </a>
                </Button>
              </div>
            </div>

            <div
              className="flex flex-col h-full text-center p-8 rounded-lg bg-gradient-to-br from-accent/5 to-primary/5 border border-accent/10 hover-scale cursor-pointer transition-all duration-300 hover:from-accent/10 hover:to-primary/10 hover:border-accent/20"
              onClick={() => window.open('https://github.com/therealm-tech/simple-kube-controller', '_blank')}
            >
              <div className="flex items-center justify-center mb-6">
                <div className="p-4 rounded-lg bg-accent/10">
                  <Code className="h-8 w-8 text-accent" />
                </div>
              </div>

              <h4 className="text-2xl font-semibold mb-4 text-primary">Simple Kube Controller</h4>
              <p className="text-foreground/80 mb-6 text-lg flex-grow">
                {t('community.opensource.simpleKubeController.description')}
              </p>

              <div className="flex items-center justify-center space-x-4 mt-auto">
                <Button variant="outline" size="sm" asChild>
                  <a href="https://github.com/therealm-tech/simple-kube-controller" target="_blank" rel="noopener noreferrer">
                    <Github className="h-4 w-4 mr-2" />
                    {t('community.opensource.simpleKubeController.viewGithub')}
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Community;
