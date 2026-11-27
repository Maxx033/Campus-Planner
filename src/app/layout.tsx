import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { AppProvider } from '@/lib/store';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'CampusBook - Resource Booking System',
  description: 'Campus Resource Booking and Utilization System',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen bg-gray-50 text-slate-900`}>
        <AppProvider>
          {children}
        </AppProvider>
      </body>
    </html>
  );
}
