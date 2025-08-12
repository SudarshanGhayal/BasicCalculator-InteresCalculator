// Interfaces following Dependency Inversion Principle
export interface CalculationInput {
  principal: number;
  rate: number;
  time: number;
  compoundingFrequency?: number;
}

export interface CalculationResult {
  principal: number;
  interest: number;
  total: number;
  breakdown?: Array<{
    period: number;
    principal: number;
    interest: number;
    total: number;
  }>;
}

// Abstract interface for calculation strategies (Open-Closed Principle)
export interface CalculationStrategy {
  calculate(input: CalculationInput): CalculationResult;
  getName(): string;
  getDescription(): string;
}

// Basic calculator operations
export interface BasicOperation {
  execute(a: number, b: number): number;
}

export interface BasicCalculatorState {
  display: string;
  previousValue: number | null;
  operation: string | null;
  waitingForNewValue: boolean;
}