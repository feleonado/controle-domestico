"use client";

import { SummaryCards } from '@/components/finance/SummaryCards';
import { ExpenseChart } from '@/components/finance/Charts';
import { Button } from '@/components/ui/button';
import { PlusCircle, ArrowUpCircle, ArrowDownCircle } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground font-headline">Olá! 👋</h1>
          <p className="text-muted-foreground mt-1 text-lg">Aqui está o resumo das suas finanças este mês.</p>
        </div>
        <div className="flex gap-2">
          <Button asChild className="h-12 px-6 rounded-xl font-semibold shadow-lg shadow-primary/10" variant="default">
            <Link href="/entradas">
              <PlusCircle className="mr-2 h-5 w-5" /> Adicionar Renda
            </Link>
          </Button>
          <Button asChild className="h-12 px-6 rounded-xl font-semibold shadow-lg shadow-secondary/10" variant="secondary">
            <Link href="/saidas">
              <PlusCircle className="mr-2 h-5 w-5" /> Adicionar Gasto
            </Link>
          </Button>
        </div>
      </div>

      <SummaryCards />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ExpenseChart />
        </div>
        <div className="space-y-6">
          <div className="bg-card border rounded-2xl p-6 shadow-sm">
            <h3 className="text-lg font-semibold mb-4">Ações Rápidas</h3>
            <div className="grid gap-3">
              <Link href="/entradas" className="flex items-center gap-3 p-3 rounded-xl hover:bg-accent transition-colors border">
                <div className="h-10 w-10 rounded-full bg-secondary/20 flex items-center justify-center">
                  <ArrowUpCircle className="h-6 w-6 text-secondary" />
                </div>
                <div>
                  <div className="font-semibold">Nova Entrada</div>
                  <div className="text-xs text-muted-foreground">Registre um novo ganho</div>
                </div>
              </Link>
              <Link href="/saidas" className="flex items-center gap-3 p-3 rounded-xl hover:bg-accent transition-colors border">
                <div className="h-10 w-10 rounded-full bg-destructive/20 flex items-center justify-center">
                  <ArrowDownCircle className="h-6 w-6 text-destructive" />
                </div>
                <div>
                  <div className="font-semibold">Novo Gasto</div>
                  <div className="text-xs text-muted-foreground">Anote uma nova despesa</div>
                </div>
              </Link>
            </div>
          </div>

          <div className="bg-primary/5 border border-primary/10 rounded-2xl p-6">
            <h3 className="font-semibold text-primary mb-2">Dica do Mês</h3>
            <p className="text-sm text-foreground/80 leading-relaxed">
              Tente manter suas despesas fixas abaixo de 50% da sua renda para garantir uma reserva de emergência saudável.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}