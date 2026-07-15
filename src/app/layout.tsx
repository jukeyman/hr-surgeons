import type { Metadata } from 'next';
import { Inter, Outfit, Cormorant_Garamond } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const outfit = Outfit({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-outfit',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-cormorant',
});

export const metadata: Metadata = {
  title: 'HR Surgeons | Sovereign Employee Relations & Workplace Investigations',
  description: 'High-touch, independent employee relations consulting and board-level workplace investigations for Private Equity portfolios, Healthcare, and SaaS organizations.',
  keywords: 'independent workplace investigator, employee relations consultant, workplace investigations, private equity hr consulting, fractional employee relations director, healthcare hr consulting, performance management framework',
};


import Header from '@/components/header';
import Footer from '@/components/footer';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable} ${cormorant.variable}`}>
      <body className="antialiased selection:bg-teal-500 selection:text-white flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}



