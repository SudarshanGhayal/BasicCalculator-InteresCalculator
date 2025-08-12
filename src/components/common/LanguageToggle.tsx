// Language toggle component following Single Responsibility
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Languages } from 'lucide-react';

export const LanguageToggle: React.FC = () => {
  const { i18n, t } = useTranslation();

  const toggleLanguage = () => {
    const newLanguage = i18n.language === 'en' ? 'mr' : 'en';
    i18n.changeLanguage(newLanguage);
  };

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={toggleLanguage}
      className="gap-2 border-primary/20 bg-card/50 backdrop-blur-sm hover:bg-primary/10 transition-all duration-300"
    >
      <Languages className="h-4 w-4" />
      {i18n.language === 'en' ? 'मराठी' : 'English'}
    </Button>
  );
};