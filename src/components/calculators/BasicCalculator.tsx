// Basic calculator component following Single Responsibility
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useCalculator } from '@/contexts/CalculatorContext';
import { CalculatorCard } from '@/components/common/CalculatorCard';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { BasicCalculatorState } from '@/types/calculator';

export const BasicCalculator: React.FC = () => {
  const { t } = useTranslation();
  const { calculateBasicOperation } = useCalculator();
  
  const [state, setState] = useState<BasicCalculatorState>({
    display: '0',
    previousValue: null,
    operation: null,
    waitingForNewValue: false
  });
  
  const [error, setError] = useState<string>('');

  const inputNumber = (num: string) => {
    setError('');
    
    if (state.waitingForNewValue) {
      setState({
        ...state,
        display: num,
        waitingForNewValue: false
      });
    } else {
      setState({
        ...state,
        display: state.display === '0' ? num : state.display + num
      });
    }
  };

  const inputOperation = (nextOperation: string) => {
    const inputValue = parseFloat(state.display);

    if (state.previousValue === null) {
      setState({
        ...state,
        previousValue: inputValue,
        operation: nextOperation,
        waitingForNewValue: true
      });
    } else if (state.operation) {
      performCalculation(nextOperation);
    }
  };

  const performCalculation = async (nextOperation?: string) => {
    const inputValue = parseFloat(state.display);
    
    if (state.previousValue !== null && state.operation) {
      try {
        const result = await calculateBasicOperation(
          state.previousValue,
          inputValue,
          state.operation
        );

        setState({
          display: String(result),
          previousValue: nextOperation ? result : null,
          operation: nextOperation || null,
          waitingForNewValue: !!nextOperation
        });
      } catch (err) {
        setError(err instanceof Error ? err.message : t('errors.invalid_input'));
        clear();
      }
    }
  };

  const clear = () => {
    setState({
      display: '0',
      previousValue: null,
      operation: null,
      waitingForNewValue: false
    });
    setError('');
  };

  const inputDecimal = () => {
    if (state.waitingForNewValue) {
      setState({
        ...state,
        display: '0.',
        waitingForNewValue: false
      });
    } else if (state.display.indexOf('.') === -1) {
      setState({
        ...state,
        display: state.display + '.'
      });
    }
  };

  const buttonClass = "h-12 text-lg font-semibold transition-all duration-200 hover:scale-105";
  const numberButtonClass = `${buttonClass} bg-muted hover:bg-muted/80`;
  const operatorButtonClass = `${buttonClass} bg-primary hover:bg-primary/90 text-primary-foreground`;
  const specialButtonClass = `${buttonClass} bg-accent hover:bg-accent/90 text-accent-foreground`;

  return (
    <CalculatorCard title={t('calculators.basic_calculator')}>
      <div className="max-w-xs mx-auto space-y-4">
        {/* Display */}
        <div className="p-4 bg-muted/30 rounded-lg border border-primary/20">
          <div className="text-right text-2xl font-mono font-bold text-foreground min-h-[2rem]">
            {state.display}
          </div>
          {state.operation && state.previousValue && (
            <div className="text-right text-sm text-muted-foreground">
              {state.previousValue} {state.operation}
            </div>
          )}
        </div>

        {error && (
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {/* Button Grid */}
        <div className="grid grid-cols-4 gap-2">
          {/* Row 1 */}
          <Button onClick={clear} className={`${specialButtonClass} col-span-2`}>
            {t('labels.clear')}
          </Button>
          <Button onClick={() => inputOperation('/')} className={operatorButtonClass}>
            ÷
          </Button>
          <Button onClick={() => inputOperation('*')} className={operatorButtonClass}>
            ×
          </Button>

          {/* Row 2 */}
          <Button onClick={() => inputNumber('7')} className={numberButtonClass}>
            7
          </Button>
          <Button onClick={() => inputNumber('8')} className={numberButtonClass}>
            8
          </Button>
          <Button onClick={() => inputNumber('9')} className={numberButtonClass}>
            9
          </Button>
          <Button onClick={() => inputOperation('-')} className={operatorButtonClass}>
            −
          </Button>

          {/* Row 3 */}
          <Button onClick={() => inputNumber('4')} className={numberButtonClass}>
            4
          </Button>
          <Button onClick={() => inputNumber('5')} className={numberButtonClass}>
            5
          </Button>
          <Button onClick={() => inputNumber('6')} className={numberButtonClass}>
            6
          </Button>
          <Button onClick={() => inputOperation('+')} className={operatorButtonClass}>
            +
          </Button>

          {/* Row 4 */}
          <Button onClick={() => inputNumber('1')} className={numberButtonClass}>
            1
          </Button>
          <Button onClick={() => inputNumber('2')} className={numberButtonClass}>
            2
          </Button>
          <Button onClick={() => inputNumber('3')} className={numberButtonClass}>
            3
          </Button>
          <Button 
            onClick={() => performCalculation()} 
            className={`${operatorButtonClass} row-span-2`}
          >
            =
          </Button>

          {/* Row 5 */}
          <Button onClick={() => inputNumber('0')} className={`${numberButtonClass} col-span-2`}>
            0
          </Button>
          <Button onClick={inputDecimal} className={numberButtonClass}>
            .
          </Button>
        </div>
      </div>
    </CalculatorCard>
  );
};