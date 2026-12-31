import { Button } from "@/components/ui/button";
import { BookOpen, FolderGit2, Github, Layers, LayoutGrid, Pin, Server, SlidersHorizontal } from "lucide-react";
import { useTranslation } from "react-i18next";

const rules = [
  { key: "what", icon: LayoutGrid },
  { key: "how", icon: SlidersHorizontal },
  { key: "where", icon: Server },
  { key: "override", icon: Layers },
  { key: "revision", icon: Pin },
  { key: "repositories", icon: FolderGit2 }
] as const;

type ProjectLinksProps = {
  docs: { href: string; label: string };
  github: string;
};

const ProjectLinks = ({ docs, github }: ProjectLinksProps) => {
  const { t } = useTranslation();

  return (
    <div className="flex flex-wrap gap-3">
      <Button variant="outline" size="sm" asChild>
        <a href={docs.href} target="_blank" rel="noopener noreferrer">
          <BookOpen className="mr-2 h-4 w-4" />
          {docs.label}
        </a>
      </Button>
      <Button variant="outline" size="sm" asChild>
        <a href={github} target="_blank" rel="noopener noreferrer">
          <Github className="mr-2 h-4 w-4" />
          {t('deployment.viewGithub')}
        </a>
      </Button>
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

        <div className="mx-auto max-w-5xl bg-card rounded-2xl p-6 md:p-12 elegant-shadow">
          <h3 className="text-2xl font-bold mb-4 text-primary">Layout Spec</h3>
          <p className="text-lg text-foreground/80 max-w-3xl mb-8">
            {t('deployment.layoutSpec.description')}
          </p>

          <ul className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            {rules.map(({ key, icon: Icon }) => (
              <li key={key} className="flex gap-4">
                <Icon className="mt-1 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                <div className="min-w-0">
                  <h4 className="font-semibold mb-2">{t(`deployment.layoutSpec.rules.${key}.title`)}</h4>
                  <p className="text-foreground/80">{t(`deployment.layoutSpec.rules.${key}.description`)}</p>
                </div>
              </li>
            ))}
          </ul>

          <p className="text-foreground/80 mb-6">{t('deployment.layoutSpec.argocd')}</p>
          <ProjectLinks
            docs={{
              href: "https://github.com/therealm-tech/layout-spec/blob/main/SPEC.md",
              label: t('deployment.readSpec')
            }}
            github="https://github.com/therealm-tech/layout-spec"
          />

          <div className="mt-12 border-t border-border pt-12">
            <h3 className="text-2xl font-bold mb-4 text-primary">trlctl</h3>
            <p className="text-foreground/80 max-w-3xl mb-6">{t('deployment.trlctl.description')}</p>
            <ProjectLinks
              docs={{ href: "https://trlctl.therealm.tech", label: t('deployment.readDocs') }}
              github="https://github.com/therealm-tech/trlctl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Deployment;
