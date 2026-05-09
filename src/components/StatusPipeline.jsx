import useScrollReveal from '../hooks/useScrollReveal'
import { useMedia } from '../hooks/useMediaToggle'
import MediaToggle from './MediaToggle'

const statusesOn = [
  { label: 'Backlog', color: 'bg-gray-400' },
  { label: 'Produção', color: 'bg-blue-500' },
  { label: 'Em Revisão - Social Media', color: 'bg-blue-400' },
  { label: 'Em Revisão - Diretor Criativo', color: 'bg-gold' },
  { label: 'Em Revisão - Gestor', color: 'bg-flame' },
  { label: 'Ajustes Necessários', color: 'bg-red-500' },
  { label: 'Aprovado', color: 'bg-emerald-500' },
  { label: 'Agendamento', color: 'bg-violet-500' },
  { label: 'Publicado', color: 'bg-emerald-400' },
  { label: 'Cancelado', color: 'bg-gray-500' },
]

const statusesOff = [
  { label: 'Backlog', color: 'bg-gray-400' },
  { label: 'Produção', color: 'bg-blue-500' },
  { label: 'Em Revisão - Diretor Criativo', color: 'bg-gold' },
  { label: 'Em Revisão - Gestor', color: 'bg-flame' },
  { label: 'Ajustes Necessários', color: 'bg-red-500' },
  { label: 'Aprovado', color: 'bg-emerald-500' },
  { label: 'Produção OFF', color: 'bg-violet-500' },
  { label: 'Concluído', color: 'bg-emerald-400' },
  { label: 'Cancelado', color: 'bg-gray-500' },
]

export default function StatusPipeline() {
  const [titleRef, titleVisible] = useScrollReveal()
  const [badgesRef, badgesVisible] = useScrollReveal(0.1)
  const { media } = useMedia()

  const statuses = media === 'on' ? statusesOn : statusesOff

  return (
    <section id="status" className="relative py-20 md:py-32 bg-gradient-to-r from-[#EA580C]/[0.09] via-[#fef0e2] to-[#EA580C]/[0.09] shadow-[0_-25px_50px_-5px_rgba(101,67,33,0.2),0_25px_50px_-5px_rgba(101,67,33,0.2)]">
      <div className="container-x">
        <div ref={titleRef} className={`reveal-left ${titleVisible ? 'visible' : ''}`}>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
            <div>
              <p className="eyebrow mb-4">Pipeline</p>
              <h2 className="h-display text-4xl md:text-5xl text-cream">
                Status do ClickUp
              </h2>
            </div>
            <MediaToggle />
          </div>
          <p className="text-ash max-w-2xl mb-12">
            Cada tarefa passa por estes status na ordem. Fica claro em que etapa
            o material está parado e com quem está a responsabilidade.
          </p>
        </div>

        <div ref={badgesRef} className="flex flex-wrap gap-3">
          {statuses.map((s, i) => (
            <div
              key={`${media}-${i}`}
              className={`flex items-center gap-2.5 px-4 py-2.5 rounded-full border border-line bg-white hover:border-flame/30 transition-colors shadow-sm switch-in switch-in-${Math.min(i + 1, 10)} min-w-[160px]`}
            >
              <span className={`w-2.5 h-2.5 rounded-full ${s.color} pulse-dot`} />
              <span className="text-sm text-cream font-medium">{s.label}</span>
              <span className="text-xs text-ash font-mono">{i + 1}/{statuses.length}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
