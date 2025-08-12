// Reusable calculator card component following Generalization principle
import React, { ReactNode } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface CalculatorCardProps {
  title: string;
  children: ReactNode;
  className?: string;
}

export const CalculatorCard: React.FC<CalculatorCardProps> = ({ 
  title, 
  children, 
  className = '' 
}) => {
  return (
    <Card className={`bg-gradient-to-br from-card to-card/80 border-primary/20 backdrop-blur-sm shadow-xl ${className}`}>
      <CardHeader className="pb-4">
        <CardTitle className="text-xl font-semibold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {children}
      </CardContent>
    </Card>
  );
};