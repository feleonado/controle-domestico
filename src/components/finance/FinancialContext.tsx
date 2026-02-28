"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { FinanceEntry, FinanceExpense, CategoryBudget } from '@/lib/types';

interface FinancialContextType {
  entries: FinanceEntry[];
  expenses: FinanceExpense[];
  budgets: CategoryBudget[];
  selectedMonth: Date;
  setSelectedMonth: (date: Date) => void;
  addEntry: (entry: Omit<FinanceEntry, 'id'>) => void;
  addExpense: (expense: Omit<FinanceExpense, 'id'>) => void;
  updateBudget: (budget: CategoryBudget) => void;
  deleteEntry: (id: string) => void;
  deleteExpense: (id: string) => void;
}

const FinancialContext = createContext<FinancialContextType | undefined>(undefined);

export function FinancialProvider({ children }: { children: ReactNode }) {
  const [entries, setEntries] = useState<FinanceEntry[]>([]);
  const [expenses, setExpenses] = useState<FinanceExpense[]>([]);
  const [budgets, setBudgets] = useState<CategoryBudget[]>([]);
  const [selectedMonth, setSelectedMonth] = useState<Date>(new Date());
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const savedEntries = localStorage.getItem('entries');
    const savedExpenses = localStorage.getItem('expenses');
    const savedBudgets = localStorage.getItem('budgets');

    if (savedEntries) setEntries(JSON.parse(savedEntries));
    if (savedExpenses) setExpenses(JSON.parse(savedExpenses));
    if (savedBudgets) setBudgets(JSON.parse(savedBudgets));
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('entries', JSON.stringify(entries));
      localStorage.setItem('expenses', JSON.stringify(expenses));
      localStorage.setItem('budgets', JSON.stringify(budgets));
    }
  }, [entries, expenses, budgets, isLoaded]);

  const addEntry = (entry: Omit<FinanceEntry, 'id'>) => {
    const newEntry = { ...entry, id: Math.random().toString(36).substr(2, 9) };
    setEntries((prev) => [...prev, newEntry]);
  };

  const addExpense = (expense: Omit<FinanceExpense, 'id'>) => {
    const newExpense = { ...expense, id: Math.random().toString(36).substr(2, 9) };
    setExpenses((prev) => [...prev, newExpense]);
  };

  const updateBudget = (budget: CategoryBudget) => {
    setBudgets((prev) => {
      const exists = prev.find((b) => b.category === budget.category);
      if (exists) {
        return prev.map((b) => (b.category === budget.category ? budget : b));
      }
      return [...prev, budget];
    });
  };

  const deleteEntry = (id: string) => {
    setEntries((prev) => prev.filter((e) => e.id !== id));
  };

  const deleteExpense = (id: string) => {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  };

  return (
    <FinancialContext.Provider
      value={{
        entries,
        expenses,
        budgets,
        selectedMonth,
        setSelectedMonth,
        addEntry,
        addExpense,
        updateBudget,
        deleteEntry,
        deleteExpense,
      }}
    >
      {children}
    </FinancialContext.Provider>
  );
}

export function useFinance() {
  const context = useContext(FinancialContext);
  if (context === undefined) {
    throw new Error('useFinance must be used within a FinancialProvider');
  }
  return context;
}