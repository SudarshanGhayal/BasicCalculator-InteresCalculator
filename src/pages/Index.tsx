import React, { useState } from 'react';
import { useIsMobile } from '@/hooks/use-mobile';
import { MobileLayout } from '@/components/layout/MobileLayout';
import { AppLayout } from '@/components/layout/AppLayout';
import { InterestCalculator } from '@/components/calculators/InterestCalculator';
import { BasicCalculator } from '@/components/calculators/BasicCalculator';

const Index = () => {
  const [activeCalculator, setActiveCalculator] = useState('simple_interest');
  const isMobile = useIsMobile();

  const renderCalculator = () => {
    switch (activeCalculator) {
      case 'simple_interest':
      case 'compound_interest':
      case 'reducing_balance':
      case 'fixed_deposit':
        return <InterestCalculator strategyName={activeCalculator} />;
      case 'basic_calculator':
        return <BasicCalculator />;
      default:
        return <InterestCalculator strategyName="simple_interest" />;
    }
  };

  const Layout = isMobile ? MobileLayout : AppLayout;

  return (
    <Layout 
      activeCalculator={activeCalculator}
      onCalculatorChange={setActiveCalculator}
    >
      {renderCalculator()}
    </Layout>
  );
};

export default Index;
