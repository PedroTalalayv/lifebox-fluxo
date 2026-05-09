import Header from './components/Header'
import Hero from './components/Hero'
import Fluxos from './components/Fluxos'
import StatusPipeline from './components/StatusPipeline'
import CustomFields from './components/CustomFields'
import Automacoes from './components/Automacoes'
import AntesDepois from './components/AntesDepois'
import Footer from './components/Footer'
import { MediaProvider } from './hooks/useMediaToggle'

export default function App() {
  return (
    <MediaProvider>
      <div className="min-h-screen bg-[#fcf7f0] text-[#1A1A1A] relative">
        <Header />
        <main>
          <div className="relative">
            <Hero />
            <Fluxos />
            <div className="absolute top-1/2 -translate-y-1/2 left-0 w-[500px] h-[500px] bg-[radial-gradient(circle_at_center_left,_#EA580C_0%,_transparent_70%)] opacity-40 pointer-events-none z-0 blur-[40px]" />
          </div>
          <StatusPipeline />
          <CustomFields />
          <Automacoes />
          <AntesDepois />
        </main>
        <Footer />
      </div>
    </MediaProvider>
  )
}
