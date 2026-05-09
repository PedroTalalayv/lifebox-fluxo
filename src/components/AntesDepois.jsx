import { X, Check } from 'lucide-react'
import useScrollReveal from '../hooks/useScrollReveal'

const before = [
  'Aprovações e feedbacks pelo WhatsApp, sem registro',
  'Informações desencontradas e versões divergentes',
  'Sem clareza de quem precisa aprovar e quando',
  'Retrabalho por falta de briefing estruturado',
  'Material parado sem que ninguém saiba com quem está',
]

const after = [
  'Aprovações centralizadas no ClickUp com histórico completo',
  'Feedbacks registrados nos comentários da tarefa com @menções',
  'Custom Fields indicam status de aprovação de cada revisor',
  'Pipeline visual mostra exatamente onde cada peça está parada',
  'Automações notificam o responsável e avançam o status automaticamente',
]

export default function AntesDepois() {
  const [titleRef, titleVisible] = useScrollReveal()
  const [beforeRef, beforeVisible] = useScrollReveal(0.1)
  const [afterRef, afterVisible] = useScrollReveal(0.1)

  return (
    <section id="antes-depois" className="py-20 md:py-32">
      <div className="container-x">
        <div ref={titleRef} className={`reveal ${titleVisible ? 'visible' : ''}`}>
          <p className="eyebrow mb-4">Transformação</p>
          <h2 className="h-display text-4xl md:text-5xl text-cream mb-16">
            Antes &amp; Depois
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div ref={beforeRef} className={`card p-8 border-red-400/30 reveal-left ${beforeVisible ? 'visible' : ''}`}>
            <h3 className="font-display font-medium text-red-600 text-lg mb-6">Antes</h3>
            <ul className="space-y-4">
              {before.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <X size={16} className="text-red-500 mt-0.5 shrink-0" />
                  <span className="text-sm text-ash">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div ref={afterRef} className={`relative p-8 rounded-2xl overflow-hidden shadow-[0_0_20px_4px_rgba(234,88,12,0.3)] border border-[#EA580C]/40 bg-white reveal-right ${afterVisible ? 'visible' : ''} stagger-2`}>
            <div className="absolute inset-0 bg-gradient-to-br from-[#EA580C]/[0.04] via-white/80 to-[#EA580C]/[0.02] pointer-events-none" />
            <div className="absolute -top-16 -right-16 w-72 h-72 bg-[#EA580C]/5 rounded-full blur-[80px] pointer-events-none" />
            <div className="absolute -bottom-12 -left-12 w-56 h-56 bg-[#EA580C]/4 rounded-full blur-[60px] pointer-events-none" />
            <div className="relative z-10">
              <h3 className="font-display font-medium text-flame text-lg mb-6">Depois</h3>
              <ul className="space-y-4">
                {after.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check size={16} className="text-flame mt-0.5 shrink-0" />
                    <span className="text-sm text-cream">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
