"use client";

import { useFinance } from '@/components/finance/FinancialContext';
import { CATEGORIES } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Target, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';

export default function PlanejamentoPage() {
  const { budgets, expenses, selectedMonth, updateBudget } = useFinance();
  const [editing, setEditing] = useState<string | null>(null);

  const currentExpenses = expenses.filter(e => {
    const d = new Date(e.date);
    return d.getMonth() === selectedMonth.getMonth() && d.getFullYear() === selectedMonth.getFullYear();
  });

  const getCategorySpent = (cat: string) => 
    currentExpenses.filter(e => e.category === cat).reduce((sum, e) => sum + e.value, 0);

  const getCategoryBudget = (cat: string) => 
    budgets.find(b => b.category === cat)?.limit || 0;

  const formatCurrency = (val: number) => 
    new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val);

  const totalPlanned = budgets.reduce((acc, curr) => acc + curr.limit, 0);
  const totalSpent = currentExpenses.reduce((acc, curr) => acc + curr.value, 0);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">Planejamento do Mês</h1>
        <p className="text-muted-foreground">Defina metas de gastos para cada categoria e mantenha o controle.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card className="bg-primary/5 border-primary/20">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium uppercase text-primary">Total Planejado</CardTitle>
            <Target className="h-5 w-5 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{formatCurrency(totalPlanned)}</div>
          </CardContent>
        </Card>
        <Card className={totalSpent > totalPlanned && totalPlanned > 0 ? 'bg-destructive/10 border-destructive/20' : 'bg-secondary/10 border-secondary/20'}>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium uppercase">Total Gasto</CardTitle>
            {totalSpent > totalPlanned && totalPlanned > 0 ? <AlertTriangle className="h-5 w-5 text-destructive" /> : <CheckCircle2 className="h-5 w-5 text-secondary" />}
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{formatCurrency(totalSpent)}</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {CATEGORIES.map(category => {
          const spent = getCategorySpent(category);
          const limit = getCategoryBudget(category);
          const percent = limit > 0 ? (spent / limit) * 100 : 0;
          const isOver = limit > 0 && spent > limit;

          return (
            <Card key={category} className={`overflow-hidden transition-all ${isOver ? 'border-destructive ring-1 ring-destructive/20 shadow-lg' : 'shadow-sm'}`}>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">{category}</CardTitle>
                  {isOver && <AlertTriangle className="h-5 w-5 text-destructive" />}
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Gasto: {formatCurrency(spent)}</span>
                    <span className="font-semibold">{limit > 0 ? `${percent.toFixed(0)}%` : 'Sem limite'}</span>
                  </div>
                  <Progress value={Math.min(percent, 100)} className={`h-2 ${isOver ? 'bg-destructive/20 [&>div]:bg-destructive' : ''}`} />
                </div>

                {editing === category ? (
                  <div className="flex gap-2 animate-in slide-in-from-top-1">
                    <Input 
                      type="number" 
                      placeholder="Limite (R$)" 
                      defaultValue={limit || ''}
                      autoFocus
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          updateBudget({ category, limit: Number(e.currentTarget.value) });
                          setEditing(null);
                        }
                      }}
                    />
                    <Button size="sm" onClick={(e) => {
                      const input = e.currentTarget.previousElementSibling as HTMLInputElement;
                      updateBudget({ category, limit: Number(input.value) });
                      setEditing(null);
                    }}>OK</Button>
                  </div>
                ) : (
                  <div className="flex justify-between items-center">
                    <div className="text-sm">
                      <span className="text-muted-foreground">Meta: </span>
                      <span className="font-bold">{limit > 0 ? formatCurrency(limit) : '---'}</span>
                    </div>
                    <Button variant="outline" size="sm" onClick={() => setEditing(category)}>
                      {limit > 0 ? 'Ajustar' : 'Definir'}
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}