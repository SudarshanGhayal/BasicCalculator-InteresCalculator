// Basic calculator operations following Single Responsibility Principle
import { BasicOperation } from '@/types/calculator';

export class AdditionOperation implements BasicOperation {
  execute(a: number, b: number): number {
    return a + b;
  }
}

export class SubtractionOperation implements BasicOperation {
  execute(a: number, b: number): number {
    return a - b;
  }
}

export class MultiplicationOperation implements BasicOperation {
  execute(a: number, b: number): number {
    return a * b;
  }
}

export class DivisionOperation implements BasicOperation {
  execute(a: number, b: number): number {
    if (b === 0) {
      throw new Error('Division by zero is not allowed');
    }
    return a / b;
  }
}

// Factory for operations (Generalization principle)
export class OperationFactory {
  private static operations: Map<string, BasicOperation> = new Map([
    ['+', new AdditionOperation()],
    ['-', new SubtractionOperation()],
    ['*', new MultiplicationOperation()],
    ['/', new DivisionOperation()],
  ]);

  static getOperation(operator: string): BasicOperation {
    const operation = this.operations.get(operator);
    if (!operation) {
      throw new Error(`Unsupported operation: ${operator}`);
    }
    return operation;
  }

  static getSupportedOperations(): string[] {
    return Array.from(this.operations.keys());
  }
}