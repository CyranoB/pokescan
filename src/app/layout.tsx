import { Nunito } from 'next/font/google';
import { ReactNode } from 'react';
import { Toaster } from 'react-hot-toast';
import { Viewport } from 'next';
import { BottomNav } from '@/components/pokescan/BottomNav';

import '@/assets/styles/globals.scss';

const nunito = Nunito({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  display: 'swap',
  variable: '--font-nunito',
});

export const viewport: Viewport = {
  themeColor: '#E3350D',
  width: 'device-width',
  initialScale: 1,
};

export const metadata = {
  title: 'PokéScan — Scannez. Collectionnez. Évaluez.',
  description: 'Application mobile pour scanner vos cartes Pokémon et suivre leur valeur de marché.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className={nunito.className} style={{ backgroundColor: '#F5F5F7', fontFamily: 'Nunito, sans-serif' }}>
        {/* Outer background for desktop */}
        <div className="min-h-screen" style={{ backgroundColor: '#F5F5F7' }}>
          {/* Centered app container */}
          <div className="max-w-[480px] mx-auto relative min-h-screen" style={{ backgroundColor: '#F5F5F7' }}>
            <main className="pb-20">
              {children}
            </main>
            <BottomNav />
          </div>
        </div>
        <Toaster
          position="top-center"
          toastOptions={{
            duration: 3000,
            style: {
              fontFamily: 'Nunito, sans-serif',
              fontWeight: 600,
              fontSize: '14px',
              borderRadius: '12px',
            },
          }}
        />
      </body>
    </html>
  );
}
