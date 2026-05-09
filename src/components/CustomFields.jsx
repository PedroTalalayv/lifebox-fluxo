import { useState } from 'react'
import { Link2, UserCheck, UserCog, Layers } from 'lucide-react'
import useScrollReveal from '../hooks/useScrollReveal'

const fields = [
  {
    icon: Link2,
    name: 'Link do Material',
    type: 'URL',
    desc: 'Link da pasta do Drive com o material finalizado para revisão.',
  },
  {
    icon: UserCheck,
    name: 'Aprovação Diretor Criativo',
    type: 'Dropdown',
    desc: 'Aguardando, Aprovado ou Reprovado (Ajustes). Registra a validação visual e estética.',
  },
  {
    icon: UserCog,
    name: 'Aprovação Gestor',
    type: 'Dropdown',
    desc: 'Aguardando, Aprovado ou Reprovado (Ajustes). Registra a validação estratégica final.',
  },
  {
    icon: Layers,
    name: 'Tipo de Mídia',
    type: 'Dropdown',
    desc: 'Mídia ON ou Mídia OFF. Diferencia qual fluxo a tarefa deve seguir.',
  },
]

export default function CustomFields() {
  const [titleRef, titleVisible] = useScrollReveal()
  const [cardsRef, cardsVisible] = useScrollReveal(0.1)
  const [hoveredIndex, setHoveredIndex] = useState(null)

  return (
    <section id="campos" className="py-20 md:py-32">
      <div className="container-x">
        <div ref={titleRef} className={`reveal-right ${titleVisible ? 'visible' : ''}`}>
          <p className="eyebrow mb-4">Campos Personalizados</p>
          <h2 className="h-display text-4xl md:text-5xl text-cream mb-6">
            Custom Fields
          </h2>
          <p className="text-ash max-w-2xl mb-12">
            Campos criados no nível do Espaço ou Pasta para manter registro claro
            de quem aprovou o quê e evitar que informações se percam.
          </p>
        </div>

        <div ref={cardsRef} className="grid gap-4 sm:grid-cols-2">
          {fields.map((f, i) => {
            const isHovered = hoveredIndex === i
            const isFaded = hoveredIndex !== null && hoveredIndex !== i

            return (
              <div
                key={i}
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
                className={`card p-5 flex gap-4 transition-all duration-75 ease-out reveal ${cardsVisible ? 'visible' : ''} stagger-${Math.min(i + 1, 5)}`}
                style={{
                  transform: isHovered ? 'scale(1.12)' : isFaded ? 'scale(0.98)' : 'scale(1)',
                  filter: isFaded ? 'blur(1px)' : 'none',
                  opacity: isFaded ? 0.7 : 1,
                  boxShadow: isHovered ? '0 0 24px 6px rgba(234,88,12,0.35)' : 'none',
                  borderColor: isHovered ? 'rgba(234,88,12,0.5)' : undefined,
                  zIndex: isHovered ? 10 : 1,
                }}
              >
                <div className="w-10 h-10 rounded-lg bg-[#fef0e2] flex items-center justify-center shrink-0">
                  <f.icon size={18} className="text-flame" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-medium text-cream text-sm">{f.name}</h3>
                    <span className="text-[10px] font-mono text-ash px-1.5 py-0.5 bg-[#f5ede3] rounded">
                      {f.type}
                    </span>
                  </div>
                  <p className="text-xs text-ash leading-relaxed">{f.desc}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
