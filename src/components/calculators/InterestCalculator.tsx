// Interest calculator component following Low Coupling principle
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useCalculator } from '@/contexts/CalculatorContext';
import { CalculatorCard } from '@/components/common/CalculatorCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Calculator, TrendingUp } from 'lucide-react';
import { CalculationInput, CalculationResult } from '@/types/calculator';

interface InterestCalculatorProps {
  strategyName: string;
}

export const InterestCalculator: React.FC<InterestCalculatorProps> = ({ strategyName }) => {
  const { t } = useTranslation();
  const { calculateInterest } = useCalculator();
  
  const [input, setInput] = useState<CalculationInput>({
    principal: 0,
    rate: 0,
    time: 0,
    compoundingFrequency: 1
  });
  
  const [result, setResult] = useState<CalculationResult | null>(null);
  const [error, setError] = useState<string>('');
  const [isCalculating, setIsCalculating] = useState(false);

  const handleInputChange = (field: keyof CalculationInput, value: string) => {
    const numValue = parseFloat(value) || 0;
    setInput(prev => ({ ...prev, [field]: numValue }));
    setError('');
  };

  const handleCalculate = async () => {
    try {
      setIsCalculating(true);
      setError('');
      
      const calculationResult = await calculateInterest(strategyName, input);
      setResult(calculationResult);
    } catch (err) {
      setError(err instanceof Error ? err.message : t('errors.invalid_input'));
    } finally {
      setIsCalculating(false);
    }
  };

  const handleClear = () => {
    setInput({ principal: 0, rate: 0, time: 0, compoundingFrequency: 1 });
    setResult(null);
    setError('');
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 2
    }).format(amount);
  };

  return (
    <CalculatorCard title={t(`calculators.${strategyName}`)}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Input Section */}
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="principal" className="text-sm font-medium">
              {t('labels.principal')}
            </Label>
            <Input
              id="principal"
              type="number"
              placeholder={t('placeholders.enter_principal')}
              value={input.principal || ''}
              onChange={(e) => handleInputChange('principal', e.target.value)}
              className="bg-muted/30 border-primary/30 focus:border-primary"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="rate" className="text-sm font-medium">
              {t('labels.rate')}
            </Label>
            <Input
              id="rate"
              type="number"
              step="0.01"
              placeholder={t('placeholders.enter_rate')}
              value={input.rate || ''}
              onChange={(e) => handleInputChange('rate', e.target.value)}
              className="bg-muted/30 border-primary/30 focus:border-primary"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="time" className="text-sm font-medium">
              {t('labels.time')}
            </Label>
            <Input
              id="time"
              type="number"
              step="0.1"
              placeholder={t('placeholders.enter_time')}
              value={input.time || ''}
              onChange={(e) => handleInputChange('time', e.target.value)}
              className="bg-muted/30 border-primary/30 focus:border-primary"
            />
          </div>

          {(strategyName === 'compound_interest' || strategyName === 'fixed_deposit') && (
            <div className="space-y-2">
              <Label htmlFor="frequency" className="text-sm font-medium">
                {t('labels.compounding_frequency')}
              </Label>
              <Select
                value={input.compoundingFrequency?.toString()}
                onValueChange={(value) => handleInputChange('compoundingFrequency', value)}
              >
                <SelectTrigger className="bg-muted/30 border-primary/30">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">{t('frequency.annually')}</SelectItem>
                  <SelectItem value="2">{t('frequency.semi_annually')}</SelectItem>
                  <SelectItem value="4">{t('frequency.quarterly')}</SelectItem>
                  <SelectItem value="12">{t('frequency.monthly')}</SelectItem>
                  <SelectItem value="365">{t('frequency.daily')}</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}

          <div className="flex gap-2 pt-2">
            <Button
              onClick={handleCalculate}
              disabled={isCalculating || !input.principal || !input.rate || !input.time}
              className="flex-1 bg-gradient-to-r from-primary to-accent hover:shadow-lg transition-all duration-300"
            >
              <Calculator className="h-4 w-4 mr-2" />
              {isCalculating ? 'Calculating...' : t('labels.calculate')}
            </Button>
            <Button variant="outline" onClick={handleClear} className="border-primary/30">
              {t('labels.clear')}
            </Button>
          </div>
        </div>

        {/* Result Section */}
        <div className="space-y-4">
          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {result && (
            <div className="space-y-4">
              <div className="p-4 rounded-lg bg-gradient-to-br from-success/10 to-accent/10 border border-success/20">
                <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-success" />
                  {t('labels.result')}
                </h3>
                
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">{t('labels.principal_amount')}:</span>
                    <span className="font-medium">{formatCurrency(result.principal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">{t('labels.interest_earned')}:</span>
                    <span className="font-medium text-success">{formatCurrency(result.interest)}</span>
                  </div>
                  <div className="flex justify-between border-t pt-2">
                    <span className="font-semibold">{t('labels.total_amount')}:</span>
                    <span className="font-bold text-lg">{formatCurrency(result.total)}</span>
                  </div>
                </div>
              </div>

              {result.breakdown && (
                <div className="p-4 rounded-lg bg-muted/20 border border-primary/20">
                  <h4 className="font-semibold mb-2">{t('labels.yearly_breakdown')}</h4>
                  <div className="max-h-48 overflow-y-auto space-y-2">
                    {result.breakdown.map((year) => (
                      <div key={year.period} className="text-sm grid grid-cols-4 gap-2 py-1">
                        <span>{t('labels.year')} {year.period}</span>
                        <span>{formatCurrency(year.interest)}</span>
                        <span>{formatCurrency(year.total)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </CalculatorCard>
  );
};