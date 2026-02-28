"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, ArrowUpCircle, ArrowDownCircle, Target, FileText, Calendar } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useFinance } from '@/components/finance/FinancialContext';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const navItems = [
  { name: 'Painel', href: '/', icon: LayoutDashboard },
  { name: 'Entradas', href: '/entradas', icon: ArrowUpCircle },
  { name: 'Saídas', href: '/saidas', icon: ArrowDownCircle },
  { name: 'Orçamento', href: '/planejamento', icon: Target },
  { name: 'Relatórios', href: '/relatorios', icon: FileText },
];

export function Navbar() {
  const pathname = usePathname();
  const { selectedMonth, setSelectedMonth } = useFinance();

  const handleMonthChange = (val: string) => {
    const [year, month] = val.split('-').map(Number);
    setSelectedMonth(new Date(year, month - 1));
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-lg shadow-primary/20">
            <span className="text-xl font-bold">CD</span>
          </div>
          <span className="text-xl font-bold tracking-tight hidden sm:inline-block">Controle Doméstico</span>
        </div>

        <nav className="hidden md:flex items-center space-x-1 lg:space-x-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "group flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-all hover:bg-accent",
                  pathname === item.href ? "bg-accent text-primary" : "text-muted-foreground"
                )}
              >
                <Icon className={cn("h-4 w-4 transition-colors", pathname === item.href ? "text-primary" : "group-hover:text-primary")} />
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2 bg-card border rounded-lg px-3 py-1.5 shadow-sm">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <Select 
              value={`${selectedMonth.getFullYear()}-${selectedMonth.getMonth() + 1}`} 
              onValueChange={handleMonthChange}
            >
              <SelectTrigger className="w-[140px] border-none shadow-none focus:ring-0 h-7 text-sm font-semibold">
                <SelectValue placeholder="Selecione o mês" />
              </SelectTrigger>
              <SelectContent>
                {Array.from({ length: 12 }).map((_, i) => {
                  const d = new Date();
                  d.setMonth(d.getMonth() - i);
                  const val = `${d.getFullYear()}-${d.getMonth() + 1}`;
                  const label = d.toLocaleString('pt-BR', { month: 'long', year: 'numeric' });
                  return (
                    <SelectItem key={val} value={val}>
                      {label.charAt(0).toUpperCase() + label.slice(1)}
                    </SelectItem>
                  );
                })}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>
    </header>
  );
}