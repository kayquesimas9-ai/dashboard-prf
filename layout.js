import './globals.css'
export const metadata = { title: 'Dashboard PRF', description: 'Planner de estudos PRF' }

export default function RootLayout({ children }){
  return (
    <html lang="pt-BR">
      <body>
        <div className="app-root">
          {children}
        </div>
      </body>
    </html>
  )
}
