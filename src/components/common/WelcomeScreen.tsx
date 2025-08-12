// Welcome screen component for first-time users
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calculator, TrendingUp, Globe, Smartphone } from 'lucide-react';

interface WelcomeScreenProps {
  onGetStarted: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onGetStarted }) => {
  const { t } = useTranslation();

  const features = [
    {
      icon: Calculator,
      title: 'Multiple Calculators',
      description: 'Simple, compound, reducing balance & fixed deposit calculators'
    },
    {
      icon: Globe,
      title: 'Multilingual Support',
      description: 'Switch between English and Marathi instantly'
    },
    {
      icon: Smartphone,
      title: 'Mobile Optimized',
      description: 'Beautiful native mobile experience'
    },
    {
      icon: TrendingUp,
      title: 'Financial Insights',
      description: 'Detailed breakdowns and visualizations'
    }
  ];

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="max-w-2xl w-full bg-gradient-to-br from-card to-card/80 border-primary/20 backdrop-blur-sm shadow-2xl">
        <CardContent className="p-8 text-center space-y-6">
          {/* Logo and Title */}
          <div className="space-y-4">
            <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-r from-primary to-accent flex items-center justify-center">
              <Calculator className="h-10 w-10 text-primary-foreground" />
            </div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              {t('app_title')}
            </h1>
            <p className="text-lg text-muted-foreground max-w-md mx-auto">
              A comprehensive financial calculator app with multilingual support and beautiful interface
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="text-center space-y-2">
                  <div className="w-12 h-12 mx-auto rounded-lg bg-primary/10 flex items-center justify-center">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-sm">{feature.title}</h3>
                  <p className="text-xs text-muted-foreground">{feature.description}</p>
                </div>
              );
            })}
          </div>

          {/* Get Started Button */}
          <Button 
            onClick={onGetStarted}
            size="lg"
            className="bg-gradient-to-r from-primary to-accent hover:shadow-lg transition-all duration-300 px-8"
          >
            Get Started
          </Button>
        </CardContent>
      </Card>

      {/* Background decoration */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
};