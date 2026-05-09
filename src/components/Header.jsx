import { Flame } from 'lucide-react'

export default function Header() {
  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-[#fcf7f0]/80 backdrop-blur-md border-b border-line">
      <div className="container-x flex items-center justify-between h-16">
        <a href="#" className="flex items-center">
          <img src="/Principal 2.png" alt="Lifebox" className="h-8" />
        </a>

        <nav className="hidden md:flex items-center gap-8 text-sm text-ash">
          <a href="#fluxos" className="hover:text-flame transition-colors">Fluxos</a>
          <a href="#status" className="hover:text-flame transition-colors">Status</a>
          <a href="#campos" className="hover:text-flame transition-colors">Campos</a>
          <a href="#automacoes" className="hover:text-flame transition-colors">Automações</a>
          <a href="#antes-depois" className="hover:text-flame transition-colors">Antes & Depois</a>
        </nav>

        <a href="#fluxos" className="btn-ghost text-xs shadow-[0_0_12px_2px_rgba(234,88,12,0.3)] border-flame/40">
          <Flame size={14} className="text-flame" />
          Ver fluxo
        </a>
      </div>
    </header>
  )
}
