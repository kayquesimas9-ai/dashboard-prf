import Link from 'next/link'
import Sidebar from './components/Sidebar'

export default function Home(){
  return (
    <div className="layout">
      <Sidebar />
      <main className="main">
        <h1>Dashboard PRF v4.6</h1>
        <p>Bem-vindo — use o menu lateral para navegar.</p>
        <div className="cards">
          <Link href="/planner"><div className="card">Planner semanal</div></Link>
          <Link href="/materias"><div className="card">Matérias & Assuntos</div></Link>
          <Link href="/dashboard"><div className="card">Visão do Dashboard</div></Link>
        </div>
      </main>
    </div>
  )
}
