import '../src/index.css'

export const metadata = {
  title: 'array',
  description: 'Get started with Array',
  icons: {
    icon: '/favicon.svg',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
