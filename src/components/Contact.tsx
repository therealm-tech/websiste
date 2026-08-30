import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { useTranslation } from "react-i18next";

const Contact = () => {
  const { t } = useTranslation();

  return (
    <section id="contact" className="py-20 bg-gradient-section section-separator">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            {t('contact.title')}
          </h2>
          <p className="text-xl text-foreground/80 max-w-3xl mx-auto">
            {t('contact.description')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Why Choose THEREALM */}
          <Card className="elegant-shadow">
            <CardHeader>
              <CardTitle>{t('contact.whyChoose.title')}</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                <li className="flex items-center text-foreground/80">
                  <div className="w-2 h-2 bg-primary rounded-full mr-3 flex-shrink-0"></div>
                  {t('contact.whyChoose.provenExpertise')}
                </li>
                <li className="flex items-center text-foreground/80">
                  <div className="w-2 h-2 bg-primary rounded-full mr-3 flex-shrink-0"></div>
                  {t('contact.whyChoose.sustainablePractices')}
                </li>
                <li className="flex items-center text-foreground/80">
                  <div className="w-2 h-2 bg-primary rounded-full mr-3 flex-shrink-0"></div>
                  {t('contact.whyChoose.comprehensiveSecurity')}
                </li>
                <li className="flex items-center text-foreground/80">
                  <div className="w-2 h-2 bg-primary rounded-full mr-3 flex-shrink-0"></div>
                  {t('contact.whyChoose.costEffective')}
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Get in Touch */}
          <Card className="elegant-shadow">
            <CardHeader>
              <CardTitle className="text-2xl">{t('contact.contactInfo.title')}</CardTitle>
              <CardDescription>
                {t('contact.description')}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center space-x-4">
                <div className="p-3 rounded-lg bg-primary/10">
                  <Mail className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium">{t('contact.contactInfo.labels.email')}</p>
                  <p className="text-foreground/80">{t('contact.contactInfo.email')}</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="p-3 rounded-lg bg-primary/10">
                  <Phone className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium">{t('contact.contactInfo.labels.phone')}</p>
                  <p className="text-foreground/80">{t('contact.contactInfo.phone')}</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="p-3 rounded-lg bg-primary/10">
                  <MapPin className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium">{t('contact.contactInfo.labels.location')}</p>
                  <p className="text-foreground/80">{t('contact.contactInfo.location')}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;
