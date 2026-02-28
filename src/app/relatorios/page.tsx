"use client";

import { useFinance } from '@/components/finance/FinancialContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Download, TrendingUp, TrendingDown, DollarSign } from 'lucide-react';

export default function RelatoriosPage() {
  const { entries, expenses } = useFinance();

  const currentYear = new Date().getFullYear();
  const months = Array.from({ length: 12 }, (_, i) => {
    const monthEntries = entries.filter(e => {
      const d = new Date(e.date);
      return d.getMonth() === i && d.getFullYear() === currentYear;
    });
    const monthExpenses = expenses.filter(e => {
      const d = new Date(e.date);
      return d.getMonth() === i && d.getFullYear() === currentYear;
    });

    const income = monthEntries.reduce((acc, curr) => acc + curr.value, 0);
    const cost = monthExpenses.reduce((acc, curr) => acc + curr.value, 0);
    const balance = income - cost;

    return {
      month: new Date(0, i).toLocaleString('pt-BR', { month: 'short' }).toUpperCase(),
      Renda: income,
      Despesa: cost,
      Saldo: balance,
    };
  });

  const exportCSV = () => {
    const headers = ['Mês', 'Renda', 'Despesa', 'Saldo'];
    const rows = months.map(m => [m.month, m.Renda, m.Despesa, m.Saldo]);
    const csvContent = "data:text/csv;charset=utf-8," 
      + headers.join(",") + "\n" 
      + rows.map(e => e.join(",")).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `relatorio_anual_${currentYear}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const formatCurrency = (val: number) => 
    new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', notation: 'compact' }).format(val);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-headline">Relatórios Financeiros</h1>
          <p className="text-muted-foreground">Visualize o desempenho do ano de {currentYear}.</p>
        </div>
        <Button onClick={exportCSV} className="h-12 rounded-xl" variant="outline">
          <Download className="mr-2 h-5 w-5" /> Exportar CSV
        </Button>
      </div>

      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle>Fluxo de Caixa Anual</CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="h-[400px] w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={months}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} tickFormatter={formatCurrency} />
                <Tooltip 
                  formatter={(value: number) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value)}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Legend verticalAlign="top" height={36}/>
                <Line type="monotone" dataKey="Renda" stroke="#33E0AE" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                <Line type="monotone" dataKey="Despesa" stroke="#f43f5e" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                <Line type="monotone" dataKey="Saldo" stroke="#2EA9DB" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="bg-secondary/5 border-secondary/20">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium uppercase text-secondary">Média Mensal de Renda</CardTitle>
            <TrendingUp className="h-5 w-5 text-secondary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {formatCurrency(months.reduce((acc, curr) => acc + curr.Renda, 0) / 12)}
            </div>
          </CardContent>
        </Card>
        <Card className="bg-destructive/5 border-destructive/20">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium uppercase text-destructive">Média Mensal de Gastos</CardTitle>
            <TrendingDown className="h-5 w-5 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {formatCurrency(months.reduce((acc, curr) => acc + curr.Despesa, 0) / 12)}
            </div>
          </CardContent>
        </Card>
        <Card className="bg-primary/5 border-primary/20">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium uppercase text-primary">Saldo Acumulado Ano</CardTitle>
            <DollarSign className="h-5 w-5 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {formatCurrency(months.reduce((acc, curr) => acc + curr.Saldo, 0))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}