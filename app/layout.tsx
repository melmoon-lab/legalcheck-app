import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'legalcheck-app',
  description: '契約条文・関連法令・判例チェックツール',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body className="bg-white text-gray-900 antialiased">
        <header className="border-b px-8 py-4">
          <a href="/contracts" className="text-lg font-bold tracking-tight">
            legalcheck
          </a>
        </header>
        {children}
      </body>
    </html>
  )
}
