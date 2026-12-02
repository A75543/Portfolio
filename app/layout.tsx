import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Albert Rosas: Portfolio',
  description: 'The portfolio of Alberto Rosas, a hardware engineer focused on PCBA development, hardware validation, and embedded systems.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
