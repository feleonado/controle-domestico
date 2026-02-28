export type FinanceEntry = {
  id: string;
  date: string;
  description: string;
  source: 'Salário' | 'Extra' | 'Outros';
  value: number;
  observation?: string;
};

export type FinanceExpense = {
  id: string;
  date: string;
  category: string;
  description: string;
  paymentMethod: string;
  value: number;
  type: 'Fixo' | 'Variável';
};

export type CategoryBudget = {
  category: string;
  limit: number;
};

export const CATEGORIES = [
  'Moradia',
  'Alimentação',
  'Transporte',
  'Saúde',
  'Educação',
  'Lazer',
  'Assinaturas',
  'Dívidas',
  'Outros'
];

export const INCOME_SOURCES = ['Salário', 'Extra', 'Outros'];