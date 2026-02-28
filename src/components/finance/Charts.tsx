"use client";

import { useFinance } from './FinancialContext';
import { CATEGORIES } from '@/lib/types';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const COLORS = [
  '#2EA9DB', // Cyan
  '#33E0AE', // Mint
  '#f43f5e', // Rose
  '#f59e0b', // Amber
  '#8b5cf6', // Violet
  '#10b981', // Emerald
  '#3b82f6', // Blue
  '#ec4899', // Pink
  '#64748b'  // Slate
];

export function ExpenseChart() {
  const { expenses, selectedMonth } = useFinance();

  const currentExpenses = expenses.filter(e => {
    const d = new Date(e.date);
    return d.getMonth() === selectedMonth.getMonth() && d.getFullYear() === selectedMonth.getFullYear();
  });

  const data = CATEGORIES.map(cat => {
    const total = currentExpenses
      .filter(e => e.category === cat)
      .reduce((sum, e) => sum + e.value, 0);
    return { name: cat, value: total };
  }).filter(item => item.value > 0);

  if (data.length === 0) {
    return (
      <Card className="h-full shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Gastos por Categoria</CardTitle>
        </CardHeader>
        <CardContent className="flex h-64 items-center justify-center text-muted-foreground">
          Nenhum gasto registrado este mês.
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="h-full shadow-sm">
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Gastos por Categoria</CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                formatter={(value: number) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value)}
              />
              <Legend verticalAlign="bottom" height={36}/>
            </PieChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}