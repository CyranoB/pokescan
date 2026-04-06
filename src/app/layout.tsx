import { Providers } from '@/components/providers'
import { Viewport } from 'next'
import { Nunito } from 'next/font/google'
import { ReactNode } from 'react'
import { BottomNav } from '@/components/pokescan/BottomNav'

import '@/assets/styles/globals.scss'

const nunito = Nunito({
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '600', '700', '800', '900'],
})

export const viewport: Viewport = {
  themeColor: '#E3350D',
  width: 'device-width',
  initialScale: 1,
}

export const metadata = {
  title: 'PokéScan — Scannez. Collectionnez. Évaluez.',
  description: "Identifiez vos cartes Pokémon, consultez leur valeur marchande et gérez votre collection en quelques tapotements.",
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang='fr' suppressHydrationWarning>
      <body className={nunito.className} style={{ backgroundColor: '#E8E8E8', minHeight: '100vh' }}>
        <Providers>
          <div className="pokescan-container">
            <main
              className="min-h-screen"
              style={{
                backgroundColor: '#F5F5F5',
                paddingBottom: '72px',
              }}
            >
              {children}
            </main>
            <BottomNav />
          </div>
        </Providers>
      </body>
    </html>
  )
}
