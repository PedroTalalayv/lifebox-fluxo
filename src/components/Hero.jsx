import { ArrowDown } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 pb-20">
      <div className="absolute inset-0 bg-gradient-to-b from-[#fef0e2] via-[#fcf7f0] to-[#fcf7f0] pointer-events-none" />
      <div className="absolute top-0 right-0 w-[700px] h-[700px] bg-[radial-gradient(circle_at_top_right,_#EA580C_0%,_transparent_70%)] opacity-30 pointer-events-none" />

      <div className="container-x text-center relative z-10">
        <p className="eyebrow mb-6 fade-up">Manual Operacional</p>

        <h1 className="font-display font-semibold uppercase tracking-tightest leading-[0.95] text-5xl md:text-7xl lg:text-8xl text-cream mb-6 fade-up">
          Fluxo de Revisão<br />
          <span className="text-flame font-lofi uppercase">&amp; Aprovação</span>
        </h1>

        <p className="max-w-2xl mx-auto text-ash text-lg md:text-xl leading-relaxed mb-10 -mt-2 fade-up">
          Centralize aprovações, organize demandas e garanta clareza operacional
          para a equipe criativa — tudo dentro do ClickUp.
        </p>

        <a
          href="#fluxos"
          className="inline-flex items-center gap-2 px-7 py-3.5 bg-flame hover:bg-ember text-white rounded-full font-medium transition-colors fade-up shadow-[0_0_20px_4px_rgba(234,88,12,0.3)]"
        >
          Explorar o fluxo
          <ArrowDown size={16} />
        </a>
      </div>

    </section>
  )
}
