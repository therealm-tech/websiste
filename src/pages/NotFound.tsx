import { Button } from "@/components/ui/button";
import { useTranslation } from "react-i18next";

const NotFound = () => {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-section px-4">
      <div className="text-center max-w-md">
        <p className="text-7xl font-bold gradient-text mb-4">404</p>
        <h1 className="text-2xl font-bold mb-3">{t('notFound.title')}</h1>
        <p className="text-foreground/80 mb-8">{t('notFound.description')}</p>
        <Button variant="hero" asChild>
          <a href="/">{t('notFound.back')}</a>
        </Button>
      </div>
    </div>
  );
};

export default NotFound;
