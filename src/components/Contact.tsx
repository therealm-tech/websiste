import { Mail, MapPin, Phone, Send } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const reasons = [
  "provenExpertise",
  "sustainablePractices",
  "comprehensiveSecurity",
  "costEffective",
] as const;

const Contact = () => {
  const { t } = useTranslation();

  const email = t("contact.contactInfo.email");
  const phone = t("contact.contactInfo.phone");

  const details = [
    {
      icon: Mail,
      label: t("contact.contactInfo.labels.email"),
      value: email,
      href: `mailto:${email}`,
    },
    {
      icon: Phone,
      label: t("contact.contactInfo.labels.phone"),
      value: phone,
      href: `tel:${phone.replace(/\s/g, "")}`,
    },
    {
      icon: MapPin,
      label: t("contact.contactInfo.labels.location"),
      value: t("contact.contactInfo.location"),
    },
  ];

  return (
    <section
      id="contact"
      className="py-20 bg-gradient-section section-separator"
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            {t("contact.title")}
          </h2>
          <p className="text-xl text-foreground/80 max-w-3xl mx-auto">
            {t("contact.description")}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <Card className="elegant-shadow">
            <CardHeader>
              <CardTitle className="text-2xl">
                {t("contact.whyChoose.title")}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {reasons.map((reason) => (
                  <li
                    key={reason}
                    className="flex items-start text-foreground/80"
                  >
                    <div className="w-2 h-2 bg-primary rounded-full mr-3 mt-2 flex-shrink-0"></div>
                    {t(`contact.whyChoose.${reason}`)}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card className="elegant-shadow">
            <CardHeader>
              <CardTitle className="text-2xl">
                {t("contact.contactInfo.title")}
              </CardTitle>
              <CardDescription className="text-base">
                {t("contact.contactInfo.subtitle")}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {details.map((detail) => (
                <div key={detail.label} className="flex items-center space-x-4">
                  <div className="p-3 rounded-lg bg-primary/10">
                    <detail.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">{detail.label}</p>
                    {detail.href ? (
                      <a
                        href={detail.href}
                        className="text-foreground/80 hover:text-primary transition-colors"
                      >
                        {detail.value}
                      </a>
                    ) : (
                      <p className="text-foreground/80">{detail.value}</p>
                    )}
                  </div>
                </div>
              ))}

              <Button variant="hero" className="w-full" asChild>
                <a href={`mailto:${email}`}>
                  <Send className="mr-2 h-4 w-4" />
                  {t("contact.contactInfo.emailCta")}
                </a>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;
