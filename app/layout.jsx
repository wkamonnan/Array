import './home.css'
import FloatingSocials from './components/FloatingSocials.jsx'

export const metadata = {
  title: 'array',
  description: 'Architect-led luxury home builder in Bangkok.',
  icons: {
    icon: '/favicon.svg',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>
        {children}
        <FloatingSocials />
      </body>
    </html>
  )
}
