import type {Metadata} from 'next';
import './globals.css';
import { FinancialProvider } from '@/components/finance/FinancialContext';
import { Navbar } from '@/components/layout/Navbar';
import { Toaster } from '@/components/ui/toaster';

export const metadata: Metadata = {
  title: 'Controle Doméstico - Finanças Familiares',
  description: 'Controle financeiro familiar simples e direto.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased min-h-screen bg-background text-foreground">
        <FinancialProvider>
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-1 container mx-auto p-4 md:p-8">
              {children}
            </main>
          </div>
          <Toaster />
        </FinancialProvider>
      </body>
    </html>
  );
}