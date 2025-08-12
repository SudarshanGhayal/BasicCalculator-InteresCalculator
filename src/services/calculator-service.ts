// Calculator service following Dependency Inversion and Single Responsibility
import { 
  CalculationStrategy, 
  CalculationInput, 
  CalculationResult,
  BasicCalculatorState 
} from '@/types/calculator';
import { 
  SimpleInterestStrategy,
  CompoundInterestStrategy,
  ReducingBalanceStrategy,
  FixedDepositStrategy 
} from './calculations/strategies';
import { OperationFactory } from './calculations/basic-operations';

export class CalculatorService {
  private strategies: Map<string, CalculationStrategy> = new Map();

  constructor() {
    // Register calculation strategies (Open-Closed principle)
    this.registerStrategy(new SimpleInterestStrategy());
    this.registerStrategy(new CompoundInterestStrategy());
    this.registerStrategy(new ReducingBalanceStrategy());
    this.registerStrategy(new FixedDepositStrategy());
  }

  private registerStrategy(strategy: CalculationStrategy): void {
    this.strategies.set(strategy.getName(), strategy);
  }

  calculateInterest(strategyName: string, input: CalculationInput): CalculationResult {
    const strategy = this.strategies.get(strategyName);
    if (!strategy) {
      throw new Error(`Unknown calculation strategy: ${strategyName}`);
    }

    // Input validation
    this.validateInput(input);
    
    return strategy.calculate(input);
  }

  getAvailableStrategies(): Array<{ name: string; description: string }> {
    return Array.from(this.strategies.values()).map(strategy => ({
      name: strategy.getName(),
      description: strategy.getDescription()
    }));
  }

  calculateBasicOperation(a: number, b: number, operator: string): number {
    const operation = OperationFactory.getOperation(operator);
    return operation.execute(a, b);
  }

  private validateInput(input: CalculationInput): void {
    const { principal, rate, time } = input;
    
    if (principal <= 0) {
      throw new Error('Principal amount must be greater than 0');
    }
    
    if (rate < 0) {
      throw new Error('Interest rate cannot be negative');
    }
    
    if (time <= 0) {
      throw new Error('Time period must be greater than 0');
    }
  }
}

// Singleton instance
export const calculatorService = new CalculatorService();