import { useState } from 'react'
import { FileText, Eye, CheckCircle, Send, RotateCcw, Printer, Search } from 'lucide-react'
import useScrollReveal from '../hooks/useScrollReveal'
import { useMedia } from '../hooks/useMediaToggle'
import MediaToggle from './MediaToggle'

const stepsOn = [
  {
    icon: FileText,
    title: 'Produção',
    desc: 'Social Media finaliza a peça, sobe no Drive e cola o link no campo da tarefa.',
    color: 'text-flame',
  },
  {
    icon: Search,
    title: 'Revisão Social Media',
    desc: 'Social Media faz a primeira análise do material executado antes de enviar para a próxima revisão.',
    color: 'text-gold',
  },
  {
    icon: Eye,
    title: 'Revisão Criativa',
    desc: 'Diretor Criativo avalia visual e estética. Aprova ou solicita ajustes nos comentários.',
    color: 'text-flame',
  },
  {
    icon: CheckCircle,
    title: 'Revisão Gestor',
    desc: 'Gestor valida a estratégia e alinhamento com a marca. Aprova ou reprova.',
    color: 'text-gold',
  },
  {
    icon: Send,
    title: 'Agendamento',
    desc: 'Social Media vê a aprovação e realiza o agendamento da publicação.',
    color: 'text-flame',
  },
]

const stepsOff = [
  {
    icon: FileText,
    title: 'Produção',
    desc: 'Designer finaliza a peça, sobe no Drive e cola o link no campo da tarefa.',
    color: 'text-flame',
  },
  {
    icon: Eye,
    title: 'Revisão Criativa',
    desc: 'Diretor Criativo avalia a peça. Aprova ou solicita ajustes nos comentários.',
    color: 'text-gold',
  },
  {
    icon: CheckCircle,
    title: 'Revisão Gestor',
    desc: 'Gestor valida o material e dá a aprovação final.',
    color: 'text-flame',
  },
  {
    icon: Printer,
    title: 'Produção OFF',
    desc: 'Designer envia o material aprovado para a gráfica ou produção física.',
    color: 'text-gold',
  },
  {
    icon: RotateCcw,
    title: 'Concluído',
    desc: 'Material produzido e entregue. Fluxo finalizado.',
    color: 'text-flame',
  },
]

export default function Fluxos() {
  const [titleRef, titleVisible] = useScrollReveal()
  const [cardsRef, cardsVisible] = useScrollReveal(0.1)
  const [hoveredIndex, setHoveredIndex] = useState(null)
  const { media } = useMedia()

  const steps = media === 'on' ? stepsOn : stepsOff

  return (
    <section id="fluxos" className="py-20 md:py-32">
      <div className="container-x relative">
        <div ref={titleRef} className={`reveal ${titleVisible ? 'visible' : ''}`}>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-16">
            <div>
              <p className="eyebrow mb-4">Passo a passo</p>
              <h2 className="h-display text-4xl md:text-5xl text-cream">
                O fluxo completo
              </h2>
            </div>
            <MediaToggle />
          </div>
        </div>

        <div ref={cardsRef} className="grid gap-6 md:grid-cols-5">
          {steps.map((step, i) => {
            const isHovered = hoveredIndex === i
            const isFaded = hoveredIndex !== null && hoveredIndex !== i

            return (
              <div
                key={`${media}-${i}`}
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
                className={`card p-6 relative transition-all duration-75 ease-out switch-in switch-in-${i + 1} min-h-[200px]`}
                style={{
                  transform: isHovered ? 'scale(1.12)' : isFaded ? 'scale(0.98)' : 'scale(1)',
                  filter: isFaded ? 'blur(1px)' : 'none',
                  opacity: isFaded ? 0.7 : 1,
                  boxShadow: isHovered ? '0 0 24px 6px rgba(234,88,12,0.35)' : 'none',
                  borderColor: isHovered ? 'rgba(234,88,12,0.5)' : undefined,
                  zIndex: isHovered ? 10 : 1,
                }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-xs font-mono text-ash">0{i + 1}</span>
                  <step.icon size={20} className={step.color} />
                </div>
                <h3 className="font-display font-medium text-cream text-lg mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-ash leading-relaxed">{step.desc}</p>

                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-px bg-line" />
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
