"use client";

import { useFinance } from './FinancialContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowUpCircle, ArrowDownCircle, Wallet, AlertCircle } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

export function SummaryCards() {
  const { entries, expenses, selectedMonth } = useFinance();

  const currentEntries = entries.filter(e => {
    const d = new Date(e.date);
    return d.getMonth() === selectedMonth.getMonth() && d.getFullYear() === selectedMonth.getFullYear();
  });

  const currentExpenses = expenses.filter(e => {
    const d = new Date(e.date);
    return d.getMonth() === selectedMonth.getMonth() && d.getFullYear() === selectedMonth.getFullYear();
  });

  const totalIncome = currentEntries.reduce((acc, curr) => acc + curr.value, 0);
  const totalExpenses = currentExpenses.reduce((acc, curr) => acc + curr.value, 0);
  const balance = totalIncome - totalExpenses;
  const spentPercentage = totalIncome > 0 ? (totalExpenses / totalIncome) * 100 : 0;

  const formatCurrency = (val: number) => 
    new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val);

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card className="overflow-hidden border-l-4 border-l-secondary shadow-sm hover:shadow-md transition-shadow">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Renda Total</CardTitle>
          <ArrowUpCircle className="h-5 w-5 text-secondary" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-foreground">{formatCurrency(totalIncome)}</div>
        </CardContent>
      </Card>

      <Card className="overflow-hidden border-l-4 border-l-destructive shadow-sm hover:shadow-md transition-shadow">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Despesa Total</CardTitle>
          <ArrowDownCircle className="h-5 w-5 text-destructive" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-foreground">{formatCurrency(totalExpenses)}</div>
        </CardContent>
      </Card>

      <Card className={`overflow-hidden border-l-4 shadow-sm hover:shadow-md transition-shadow ${balance >= 0 ? 'border-l-primary' : 'border-l-destructive'}`}>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Saldo Livre</CardTitle>
          <Wallet className={`h-5 w-5 ${balance >= 0 ? 'text-primary' : 'text-destructive'}`} />
        </CardHeader>
        <CardContent>
          <div className={`text-2xl font-bold ${balance >= 0 ? 'text-foreground' : 'text-destructive'}`}>
            {formatCurrency(balance)}
          </div>
        </CardContent>
      </Card>

      <Card className="overflow-hidden shadow-sm hover:shadow-md transition-shadow bg-primary text-primary-foreground">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium uppercase tracking-wider opacity-90">Gasto da Renda</CardTitle>
          <AlertCircle className="h-5 w-5 opacity-90" />
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="text-2xl font-bold">{spentPercentage.toFixed(1)}%</div>
          <Progress value={Math.min(spentPercentage, 100)} className="h-2 bg-white/20" />
        </CardContent>
      </Card>
      
      {totalExpenses > totalIncome && totalIncome > 0 && (
        <div className="md:col-span-2 lg:col-span-4 bg-destructive/10 border border-destructive/20 text-destructive p-4 rounded-xl flex items-center gap-3 animate-pulse">
          <AlertCircle className="h-6 w-6" />
          <span className="font-semibold text-lg">Atenção! Suas despesas ultrapassaram sua renda este mês.</span>
        </div>
      )}
    </div>
  );
}