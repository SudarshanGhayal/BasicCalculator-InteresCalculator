// Calculator context following Dependency Inversion Principle
import React, { createContext, useContext, ReactNode } from 'react';
import { calculatorService } from '@/services/calculator-service';
import { CalculationInput, CalculationResult } from '@/types/calculator';

interface CalculatorContextType {
  calculateInterest: (strategyName: string, input: CalculationInput) => Promise<CalculationResult>;
  calculateBasicOperation: (a: number, b: number, operator: string) => Promise<number>;
  getAvailableStrategies: () => Array<{ name: string; description: string }>;
}

const CalculatorContext = createContext<CalculatorContextType | undefined>(undefined);

interface CalculatorProviderProps {
  children: ReactNode;
}

export const CalculatorProvider: React.FC<CalculatorProviderProps> = ({ children }) => {
  const calculateInterest = async (strategyName: string, input: CalculationInput): Promise<CalculationResult> => {
    return calculatorService.calculateInterest(strategyName, input);
  };

  const calculateBasicOperation = async (a: number, b: number, operator: string): Promise<number> => {
    return calculatorService.calculateBasicOperation(a, b, operator);
  };

  const getAvailableStrategies = () => {
    return calculatorService.getAvailableStrategies();
  };

  const value: CalculatorContextType = {
    calculateInterest,
    calculateBasicOperation,
    getAvailableStrategies
  };

  return (
    <CalculatorContext.Provider value={value}>
      {children}
    </CalculatorContext.Provider>
  );
};

export const useCalculator = (): CalculatorContextType => {
  const context = useContext(CalculatorContext);
  if (!context) {
    throw new Error('useCalculator must be used within a CalculatorProvider');
  }
  return context;
};