import {
  Award,
  Calendar,
  Code,
  ExternalLink,
  Github,
  MapPin,
  Mic,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const activityIcons = [Mic, Award, Calendar, MapPin] as const;
const activityKeys = [
  "educationalSpeaking",
  "conferenceSponsorship",
  "meetupOrganization",
  "localEcosystem",
] as const;

const conferences = [
  {
    key: "sunnytech",
    name: "SunnyTech",
    logo: "/images/sunnytech-logo.svg",
    website: "https://sunny-tech.io/",
  },
  {
    key: "polycloud",
    name: "Polycloud",
    logo: "/images/polycloud-logo.svg",
    website: "https://polycloud.fr/",
  },
] as const;

// `logo` is each project's own mark, under public/images. A project without
// one falls back to the generic icon rather than to a blank square.
const projects = [
  {
    key: "oas2mcp",
    name: "oas2mcp",
    logo: "/images/oas2mcp-logo.svg",
    website: "https://oas2mcp.therealm.tech/",
    github: "https://github.com/therealm-tech/oas2mcp",
  },
  {
    key: "ferriskey",
    name: "FerrisKey",
    logo: "/images/ferriskey-logo.svg",
    website: "https://ferriskey.rs/",
    github: "https://github.com/ferriskey/ferriskey",
  },
  {
    key: "pollen",
    name: "pollen",
    logo: "/images/pollen-logo.svg",
    website: "https://groupbees.github.io/pollen/",
    github: "https://github.com/groupbees/pollen",
  },
] as const;

const ProjectLogo = ({ project }: { project: (typeof projects)[number] }) => {
  if (!("logo" in project)) {
    return (
      <div className="p-4 rounded-lg bg-primary/10">
        <Code className="h-8 w-8 text-primary" />
      </div>
    );
  }

  return (
    <img src={project.logo} alt="" className="max-h-20 w-auto max-w-[8rem]" />
  );
};

const Community = () => {
  const { t } = useTranslation();

  return (
    <section id="community" className="py-20 bg-section-alt section-separator">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            {t("community.title")}
          </h2>
          <p className="text-xl text-foreground/80 max-w-3xl mx-auto">
            {t("community.description")}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {activityKeys.map((key, index) => {
            const Icon = activityIcons[index];
            return (
              <Card key={key} className="elegant-shadow">
                <CardHeader>
                  <div className="flex items-center space-x-4">
                    <div className="p-3 rounded-lg bg-accent/10 shrink-0">
                      <Icon className="h-6 w-6 text-accent" />
                    </div>
                    <CardTitle className="text-xl">
                      {t(`community.activities.${key}.title`)}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base text-foreground/80">
                    {t(`community.activities.${key}.description`)}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <section
          aria-labelledby="conferences-title"
          className="bg-card rounded-2xl p-8 elegant-shadow"
        >
          <div className="text-center mb-8">
            <h3 id="conferences-title" className="text-2xl font-bold mb-4">
              {t("community.partnerships.title")}
            </h3>
            <p className="text-foreground/80">
              {t("community.partnerships.description")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {conferences.map(({ key, name, logo, website }) => (
              <div
                key={key}
                className="flex flex-col items-center text-center p-4 md:p-8 rounded-lg bg-primary/5 border border-primary/10"
              >
                {/* The logos keep their own colours, unreadable on the dark theme without a white plate. */}
                <div className="mb-6 rounded-lg bg-white p-4">
                  <img src={logo} alt="" className="h-24 w-auto" />
                </div>
                <h4 className="text-2xl font-semibold mb-4 text-primary">
                  {name}
                </h4>
                <p className="text-foreground/80 mb-6">
                  {t(`community.partnerships.${key}.description`)}
                </p>
                <Button variant="outline" size="sm" className="mt-auto" asChild>
                  <a href={website} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="mr-2 h-4 w-4" />
                    {t(`community.partnerships.${key}.visitWebsite`)}
                  </a>
                </Button>
              </div>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="open-source-title"
          className="bg-card rounded-2xl p-8 elegant-shadow mt-12"
        >
          <div className="text-center mb-8">
            <h3 id="open-source-title" className="text-2xl font-bold mb-4">
              {t("community.opensource.title")}
            </h3>
            <p className="text-foreground/80">
              {t("community.opensource.description")}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <div
                key={project.key}
                className="flex flex-col h-full text-center p-4 md:p-8 rounded-lg bg-gradient-to-br from-primary/5 to-accent/5 border border-primary/10"
              >
                <div className="flex h-20 items-center justify-center mb-6">
                  <ProjectLogo project={project} />
                </div>

                <h4 className="text-2xl font-semibold mb-4 text-primary">
                  {project.name}
                </h4>
                <p className="text-foreground/80 mb-6 flex-grow">
                  {t(`community.opensource.${project.key}.description`)}
                </p>

                <div className="flex flex-wrap items-center justify-center gap-3 mt-auto">
                  {"website" in project && (
                    <Button variant="outline" size="sm" asChild>
                      <a
                        href={project.website}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ExternalLink className="mr-2 h-4 w-4" />
                        {t("community.opensource.visitProject")}
                      </a>
                    </Button>
                  )}
                  <Button variant="outline" size="sm" asChild>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github className="mr-2 h-4 w-4" />
                      {t("community.opensource.viewGithub")}
                    </a>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
};

export default Community;
