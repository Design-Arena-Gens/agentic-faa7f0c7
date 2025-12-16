import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Mentorat Jeunes Entrepreneurs',
  description: 'Plateforme de mentorat en ligne pour jeunes entrepreneurs locaux',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  )
}
