// Mobile-optimized layout component
import React from 'react';
import { useTranslation } from 'react-i18next';
import { LanguageToggle } from '@/components/common/LanguageToggle';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Calculator, TrendingUp, PiggyBank, CreditCard, Plus, Menu } from 'lucide-react';

interface MobileLayoutProps {
  children: React.ReactNode;
  onCalculatorChange: (calculator: string) => void;
  activeCalculator: string;
}

export const MobileLayout: React.FC<MobileLayoutProps> = ({ 
  children, 
  onCalculatorChange, 
  activeCalculator 
}) => {
  const { t } = useTranslation();

  const calculators = [
    { id: 'simple_interest', icon: TrendingUp, label: t('calculators.simple_interest') },
    { id: 'compound_interest', icon: PiggyBank, label: t('calculators.compound_interest') },
    { id: 'reducing_balance', icon: CreditCard, label: t('calculators.reducing_balance') },
    { id: 'fixed_deposit', icon: Plus, label: t('calculators.fixed_deposit') },
    { id: 'basic_calculator', icon: Calculator, label: t('calculators.basic_calculator') }
  ];

  const NavContent = ({ isMobile = false }: { isMobile?: boolean }) => (
    <div className={`space-y-2 ${isMobile ? 'pt-4' : ''}`}>
      {calculators.map((calc) => {
        const Icon = calc.icon;
        return (
          <Button
            key={calc.id}
            variant={activeCalculator === calc.id ? "default" : "ghost"}
            className={`w-full justify-start gap-3 transition-all duration-300 ${
              activeCalculator === calc.id 
                ? 'bg-gradient-to-r from-primary to-accent shadow-lg' 
                : 'hover:bg-primary/10'
            }`}
            onClick={() => onCalculatorChange(calc.id)}
          >
            <Icon className="h-4 w-4" />
            <span className="text-sm">{calc.label}</span>
          </Button>
        );
      })}
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile Header */}
      <header className="border-b border-primary/20 bg-card/90 backdrop-blur-sm sticky top-0 z-50 lg:hidden">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="lg:hidden">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="bg-background border-primary/20">
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-primary to-accent flex items-center justify-center">
                    <Calculator className="h-4 w-4 text-primary-foreground" />
                  </div>
                  <span className="font-semibold">{t('app_title')}</span>
                </div>
                <NavContent isMobile />
              </SheetContent>
            </Sheet>
            
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-primary to-accent flex items-center justify-center">
                <Calculator className="h-4 w-4 text-primary-foreground" />
              </div>
              <h1 className="text-lg font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                {t('app_title')}
              </h1>
            </div>
          </div>
          <LanguageToggle />
        </div>
      </header>

      {/* Desktop Header */}
      <header className="border-b border-primary/20 bg-card/50 backdrop-blur-sm sticky top-0 z-50 hidden lg:block">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-primary to-accent flex items-center justify-center">
                <Calculator className="h-6 w-6 text-primary-foreground" />
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                {t('app_title')}
              </h1>
            </div>
            <LanguageToggle />
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <div className="lg:grid lg:grid-cols-[280px_1fr] lg:gap-6">
          {/* Desktop Sidebar */}
          <div className="hidden lg:block">
            <div className="sticky top-24 bg-gradient-to-b from-card to-card/80 border border-primary/20 backdrop-blur-sm rounded-lg p-4">
              <h2 className="text-lg font-semibold mb-4 text-foreground/90">
                Calculators
              </h2>
              <NavContent />
            </div>
          </div>

          {/* Main Content */}
          <div className="space-y-6">
            {children}
          </div>
        </div>
      </div>

      {/* Background decoration */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 lg:w-96 lg:h-96 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 lg:w-96 lg:h-96 bg-accent/5 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
};