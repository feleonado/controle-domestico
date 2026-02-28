"use client";

import { useFinance } from '@/components/finance/FinancialContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { CATEGORIES } from '@/lib/types';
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
import { Badge } from "@/components/ui/badge";
import { PlusCircle, Trash2, ArrowDownCircle } from 'lucide-react';
import { useState } from 'react';

export default function SaidasPage() {
  const { expenses, addExpense, deleteExpense, selectedMonth } = useFinance();
  const [open, setOpen] = useState(false);

  const currentExpenses = expenses.filter(e => {
    const d = new Date(e.date);
    return d.getMonth() === selectedMonth.getMonth() && d.getFullYear() === selectedMonth.getFullYear();
  });

  const totalExpenses = currentExpenses.reduce((acc, curr) => acc + curr.value, 0);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    addExpense({
      date: formData.get('date') as string,
      category: formData.get('category') as string,
      description: formData.get('description') as string,
      paymentMethod: formData.get('paymentMethod') as string,
      value: Number(formData.get('value')),
      type: formData.get('type') as any,
    });
    setOpen(false);
  };

  const formatCurrency = (val: number) => 
    new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-headline">Gestão de Saídas</h1>
          <p className="text-muted-foreground">Registre tudo o que você gasta no dia a dia.</p>
        </div>

        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="h-12 rounded-xl shadow-lg shadow-destructive/20" variant="destructive">
              <PlusCircle className="mr-2 h-5 w-5" /> Adicionar Gasto
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px] rounded-2xl">
            <DialogHeader>
              <DialogTitle>Novo Gasto</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="date">Data</Label>
                  <Input id="date" name="date" type="date" required defaultValue={new Date().toISOString().split('T')[0]} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="category">Categoria</Label>
                  <Select name="category" required>
                    <SelectTrigger>
                      <SelectValue placeholder="Categoria" />
                    </SelectTrigger>
                    <SelectContent>
                      {CATEGORIES.map(cat => (
                        <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Descrição</Label>
                <Input id="description" name="description" placeholder="Ex: Supermercado" required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="paymentMethod">Pagamento</Label>
                  <Input id="paymentMethod" name="paymentMethod" placeholder="Ex: Cartão de Crédito" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="type">Tipo</Label>
                  <Select name="type" required defaultValue="Variável">
                    <SelectTrigger>
                      <SelectValue placeholder="Tipo" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Fixo">Fixo</SelectItem>
                      <SelectItem value="Variável">Variável</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="value">Valor (R$)</Label>
                <Input id="value" name="value" type="number" step="0.01" placeholder="0,00" required />
              </div>
              <Button type="submit" className="w-full h-12 rounded-xl" variant="destructive">Salvar Gasto</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="bg-destructive/10 border border-destructive/20 rounded-2xl p-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <ArrowDownCircle className="h-8 w-8 text-destructive" />
          <span className="text-xl font-semibold">Gasto Total</span>
        </div>
        <span className="text-2xl font-bold text-destructive">{formatCurrency(totalExpenses)}</span>
      </div>

      <div className="bg-card border rounded-2xl shadow-sm overflow-hidden">
        <Table>
          <TableHeader className="bg-muted/50">
            <TableRow>
              <TableHead>Data</TableHead>
              <TableHead>Descrição</TableHead>
              <TableHead>Categoria</TableHead>
              <TableHead>Pagamento</TableHead>
              <TableHead>Tipo</TableHead>
              <TableHead className="text-right">Valor</TableHead>
              <TableHead className="w-[50px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {currentExpenses.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="h-32 text-center text-muted-foreground">
                  Nenhum gasto registrado para este mês.
                </TableCell>
              </TableRow>
            ) : (
              currentExpenses.sort((a,b) => b.date.localeCompare(a.date)).map((expense) => (
                <TableRow key={expense.id}>
                  <TableCell>{new Date(expense.date).toLocaleDateString('pt-BR')}</TableCell>
                  <TableCell className="font-medium">{expense.description}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="font-normal">{expense.category}</Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{expense.paymentMethod}</TableCell>
                  <TableCell>
                    <span className={expense.type === 'Fixo' ? 'text-blue-500' : 'text-orange-500'}>
                      {expense.type}
                    </span>
                  </TableCell>
                  <TableCell className="text-right font-bold text-destructive">{formatCurrency(expense.value)}</TableCell>
                  <TableCell>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      onClick={() => deleteExpense(expense.id)}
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