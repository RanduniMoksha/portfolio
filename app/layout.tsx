import './globals.css'

export const metadata = {
  title: 'Randuni Moksha | Software Engineer',
  description: 'Portfolio of Randuni Moksha, a software engineer focused on AI and full-stack development.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
