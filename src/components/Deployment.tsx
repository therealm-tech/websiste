import type { ReactNode } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, FolderTree, GitCompare, Github, Pin, ShieldCheck } from "lucide-react";
import { useTranslation } from "react-i18next";

const practices = [
  { key: "separate", icon: FolderTree },
  { key: "pin", icon: Pin },
  { key: "check", icon: ShieldCheck },
  { key: "compare", icon: GitCompare }
] as const;

const layoutTree = [
  {
    key: "what",
    files: "apps/whoami/\n  app.yaml\n  values.yaml"
  },
  {
    key: "how",
    files: "envs/prod/\n  apps/whoami/\n    values.yaml"
  },
  {
    key: "where",
    files: "clusters/prod-eu-1/\n  cluster.yaml\n  envs/prod/\n    apps/whoami/default/\n      app.yaml"
  }
] as const;

const validateFinding =
  "clusters/nonprod-1/envs/dev/apps/whoami/default/app.yaml: §8.2: effective configuration: `revision` must not be set when `url` is not set";

type ToolProps = {
  name: string;
  description: string;
  docs: { href: string; label: string };
  github: string;
  children: ReactNode;
};

const Tool = ({ name, description, docs, github, children }: ToolProps) => {
  const { t } = useTranslation();

  return (
    <div className="flex min-w-0 flex-col rounded-lg border border-primary/10 bg-gradient-to-br from-primary/5 to-accent/5 p-4 md:p-8">
      <h4 className="text-2xl font-semibold mb-4 text-primary">{name}</h4>
      <p className="text-foreground/80 mb-6">{description}</p>
      <div className="mb-6 rounded-lg border border-border bg-background p-4 font-mono text-sm">
        {children}
      </div>
      <div className="mt-auto flex flex-wrap gap-3">
        <Button variant="outline" size="sm" asChild>
          <a href={docs.href} target="_blank" rel="noopener noreferrer">
            <BookOpen className="mr-2 h-4 w-4" />
            {docs.label}
          </a>
        </Button>
        <Button variant="outline" size="sm" asChild>
          <a href={github} target="_blank" rel="noopener noreferrer">
            <Github className="mr-2 h-4 w-4" />
            {t('deployment.tools.viewGithub')}
          </a>
        </Button>
      </div>
    </div>
  );
};

const Deployment = () => {
  const { t } = useTranslation();

  return (
    <section id="deployment" className="py-20 bg-section-alt section-separator">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            {t('deployment.title')}
          </h2>
          <p className="text-xl text-foreground/80 max-w-3xl mx-auto">
            {t('deployment.description')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {practices.map(({ key, icon: Icon }) => (
            <Card key={key} className="elegant-shadow">
              <CardHeader>
                <div className="flex items-center space-x-4">
                  <div className="p-3 rounded-lg bg-accent/10 shrink-0">
                    <Icon className="h-6 w-6 text-accent" />
                  </div>
                  <CardTitle className="text-xl">{t(`deployment.practices.${key}.title`)}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base text-foreground/80">
                  {t(`deployment.practices.${key}.description`)}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        <section aria-labelledby="deployment-tools-title" className="bg-card rounded-2xl p-4 md:p-8 elegant-shadow">
          <h3 id="deployment-tools-title" className="text-2xl font-bold mb-8 text-center">
            {t('deployment.tools.title')}
          </h3>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Tool
              name="Layout Spec"
              description={t('deployment.tools.layoutSpec.description')}
              docs={{
                href: "https://github.com/therealm-tech/layout-spec/blob/main/SPEC.md",
                label: t('deployment.tools.readSpec')
              }}
              github="https://github.com/therealm-tech/layout-spec"
            >
              <dl className="space-y-4">
                {layoutTree.map(({ key, files }) => (
                  <div key={key}>
                    <dt className="font-sans font-semibold text-primary">
                      {t(`deployment.tools.layoutSpec.${key}`)}
                    </dt>
                    <dd className="whitespace-pre-wrap [overflow-wrap:anywhere]">{files}</dd>
                  </div>
                ))}
              </dl>
            </Tool>

            <Tool
              name="trlctl"
              description={t('deployment.tools.trlctl.description')}
              docs={{ href: "https://trlctl.therealm.tech", label: t('deployment.tools.readDocs') }}
              github="https://github.com/therealm-tech/trlctl"
            >
              <p className="mb-4 font-semibold text-primary">$ trlctl validate</p>
              <p className="[overflow-wrap:anywhere]">{validateFinding}</p>
            </Tool>
          </div>
        </section>
      </div>
    </section>
  );
};

export default Deployment;
