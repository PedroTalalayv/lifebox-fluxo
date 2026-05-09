import { Zap, ArrowRight } from 'lucide-react'
import useScrollReveal from '../hooks/useScrollReveal'

const automations = [
  {
    trigger: 'Status → "Em Revisão - Diretor Criativo"',
    action: 'Adiciona Diretor Criativo como responsável e envia comentário automático marcando-o',
  },
  {
    trigger: 'Aprovação Diretor Criativo → "Aprovado"',
    action: 'Muda status para "Em Revisão - Gestor" e marca o Gestor automaticamente',
  },
  {
    trigger: 'Aprovação → "Reprovado (Ajustes)"',
    action: 'Muda status para "Ajustes Necessários" e reatribui ao Social Media ou Designer',
  },
  {
    trigger: 'Aprovação Gestor → "Aprovado"',
    action: 'Muda status para "Aprovado" e notifica o responsável pela publicação ou produção',
  },
  {
    trigger: 'Status → "Publicado / Concluído"',
    action: 'Registra a data de conclusão e arquiva a tarefa automaticamente',
  },
]

export default function Automacoes() {
  const [titleRef, titleVisible] = useScrollReveal()
  const [listRef, listVisible] = useScrollReveal(0.1)

  return (
    <section id="automacoes" className="relative py-20 md:py-32 bg-gradient-to-r from-[#EA580C]/[0.09] via-[#fef0e2] to-[#EA580C]/[0.09] shadow-[0_-25px_50px_-5px_rgba(101,67,33,0.2),0_25px_50px_-5px_rgba(101,67,33,0.2)]">
      <div className="container-x">
        <div ref={titleRef} className={`reveal-left ${titleVisible ? 'visible' : ''}`}>
          <p className="eyebrow mb-4">Automações</p>
          <h2 className="h-display text-4xl md:text-5xl text-cream mb-6">
            Tudo no automático
          </h2>
          <p className="text-ash max-w-2xl mb-12">
            Automações nativas do ClickUp para garantir que ninguém esqueça de aprovar
            e que o material nunca fique parado sem responsável.
          </p>
        </div>

        <div ref={listRef} className="space-y-3">
          {automations.map((a, i) => (
            <div
              key={i}
              className={`card p-5 flex flex-col sm:flex-row sm:items-center gap-4 hover:border-flame/40 transition-colors reveal ${listVisible ? 'visible' : ''} stagger-${Math.min(i + 1, 5)}`}
            >
              <Zap size={16} className="text-flame shrink-0" />
              <div className="flex-1 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                <span className="font-display text-base text-cream">{a.trigger}</span>
                <ArrowRight size={14} className="text-ash hidden sm:block shrink-0" />
                <span className="text-sm text-ash">{a.action}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
