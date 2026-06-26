import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Moyo - Modern Fintech',
  description: 'Experience seamless financial services with Moyo',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-white text-dark">{children}</body>
    </html>
  )
}
