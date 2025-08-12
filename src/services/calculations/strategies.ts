// Calculation strategies implementing Open-Closed Principle
import { CalculationStrategy, CalculationInput, CalculationResult } from '@/types/calculator';

export class SimpleInterestStrategy implements CalculationStrategy {
  calculate(input: CalculationInput): CalculationResult {
    const { principal, rate, time } = input;
    const interest = (principal * rate * time) / 100;
    
    return {
      principal,
      interest,
      total: principal + interest
    };
  }

  getName(): string {
    return 'simple_interest';
  }

  getDescription(): string {
    return 'Simple Interest Calculator';
  }
}

export class CompoundInterestStrategy implements CalculationStrategy {
  calculate(input: CalculationInput): CalculationResult {
    const { principal, rate, time, compoundingFrequency = 1 } = input;
    const total = principal * Math.pow(1 + (rate / 100) / compoundingFrequency, compoundingFrequency * time);
    const interest = total - principal;
    
    // Generate breakdown for visualization
    const breakdown = [];
    for (let year = 1; year <= time; year++) {
      const yearTotal = principal * Math.pow(1 + (rate / 100) / compoundingFrequency, compoundingFrequency * year);
      const yearInterest = yearTotal - principal;
      breakdown.push({
        period: year,
        principal,
        interest: yearInterest,
        total: yearTotal
      });
    }
    
    return {
      principal,
      interest,
      total,
      breakdown
    };
  }

  getName(): string {
    return 'compound_interest';
  }

  getDescription(): string {
    return 'Compound Interest Calculator';
  }
}

export class ReducingBalanceStrategy implements CalculationStrategy {
  calculate(input: CalculationInput): CalculationResult {
    const { principal, rate, time } = input;
    const monthlyRate = rate / 100 / 12;
    const numberOfPayments = time * 12;
    
    const emi = principal * monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments) / 
                (Math.pow(1 + monthlyRate, numberOfPayments) - 1);
    
    const totalAmount = emi * numberOfPayments;
    const interest = totalAmount - principal;
    
    return {
      principal,
      interest,
      total: totalAmount
    };
  }

  getName(): string {
    return 'reducing_balance';
  }

  getDescription(): string {
    return 'Reducing Balance Calculator';
  }
}

export class FixedDepositStrategy implements CalculationStrategy {
  calculate(input: CalculationInput): CalculationResult {
    const { principal, rate, time, compoundingFrequency = 4 } = input; // Quarterly compounding default
    const total = principal * Math.pow(1 + (rate / 100) / compoundingFrequency, compoundingFrequency * time);
    const interest = total - principal;
    
    return {
      principal,
      interest,
      total
    };
  }

  getName(): string {
    return 'fixed_deposit';
  }

  getDescription(): string {
    return 'Fixed Deposit Calculator';
  }
}