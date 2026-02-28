"use client";

import { useFinance } from '@/components/finance/FinancialContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { INCOME_SOURCES } from '@/lib/types';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { PlusCircle, Trash2, ArrowUpCircle } from 'lucide-react';
import { useState } from 'react';

export default function EntradasPage() {
  const { entries, addEntry, deleteEntry, selectedMonth } = useFinance();
  const [open, setOpen] = useState(false);

  const currentEntries = entries.filter(e => {
    const d = new Date(e.date);
    return d.getMonth() === selectedMonth.getMonth() && d.getFullYear() === selectedMonth.getFullYear();
  });

  const totalIncome = currentEntries.reduce((acc, curr) => acc + curr.value, 0);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    addEntry({
      date: formData.get('date') as string,
      description: formData.get('description') as string,
      source: formData.get('source') as any,
      value: Number(formData.get('value')),
      observation: formData.get('observation') as string,
    });
    setOpen(false);
  };

  const formatCurrency = (val: number) => 
    new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-headline">Gestão de Entradas</h1>
          <p className="text-muted-foreground">Gerencie o dinheiro que entra na conta.</p>
        </div>

        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="h-12 rounded-xl shadow-lg shadow-primary/20">
              <PlusCircle className="mr-2 h-5 w-5" /> Adicionar Renda
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px] rounded-2xl">
            <DialogHeader>
              <DialogTitle>Nova Entrada</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="date">Data</Label>
                <Input id="date" name="date" type="date" required defaultValue={new Date().toISOString().split('T')[0]} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Descrição</Label>
                <Input id="description" name="description" placeholder="Ex: Salário Mensal" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="source">Fonte</Label>
                <Select name="source" required>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione a fonte" />
                  </SelectTrigger>
                  <SelectContent>
                    {INCOME_SOURCES.map(source => (
                      <SelectItem key={source} value={source}>{source}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="value">Valor (R$)</Label>
                <Input id="value" name="value" type="number" step="0.01" placeholder="0,00" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="observation">Observação (Opcional)</Label>
                <Input id="observation" name="observation" placeholder="Algum detalhe extra?" />
              </div>
              <Button type="submit" className="w-full h-12 rounded-xl">Salvar Entrada</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="bg-secondary/10 border border-secondary/20 rounded-2xl p-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <ArrowUpCircle className="h-8 w-8 text-secondary" />
          <span className="text-xl font-semibold">Total do Mês</span>
        </div>
        <span className="text-2xl font-bold text-secondary">{formatCurrency(totalIncome)}</span>
      </div>

      <div className="bg-card border rounded-2xl shadow-sm overflow-hidden">
        <Table>
          <TableHeader className="bg-muted/50">
            <TableRow>
              <TableHead>Data</TableHead>
              <TableHead>Descrição</TableHead>
              <TableHead>Fonte</TableHead>
              <TableHead className="text-right">Valor</TableHead>
              <TableHead className="w-[50px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {currentEntries.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="h-32 text-center text-muted-foreground">
                  Nenhuma entrada registrada para este mês.
                </TableCell>
              </TableRow>
            ) : (
              currentEntries.sort((a,b) => b.date.localeCompare(a.date)).map((entry) => (
                <TableRow key={entry.id}>
                  <TableCell>{new Date(entry.date).toLocaleDateString('pt-BR')}</TableCell>
                  <TableCell className="font-medium">{entry.description}</TableCell>
                  <TableCell>{entry.source}</TableCell>
                  <TableCell className="text-right font-bold text-secondary">{formatCurrency(entry.value)}</TableCell>
                  <TableCell>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      onClick={() => deleteEntry(entry.id)}
                      className="text-muted-foreground hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}