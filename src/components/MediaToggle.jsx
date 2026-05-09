import { useMedia } from '../hooks/useMediaToggle'

export default function MediaToggle() {
  const { media, setMedia } = useMedia()

  return (
    <div className="relative inline-flex items-center bg-white rounded-full border border-line shadow-sm p-1">
      <div
        className="absolute top-1 bottom-1 rounded-full bg-flame shadow-[0_0_12px_2px_rgba(234,88,12,0.3)] transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]"
        style={{
          width: 'calc(50% - 4px)',
          left: media === 'on' ? '4px' : 'calc(50%)',
        }}
      />
      <button
        onClick={() => setMedia('on')}
        className={`relative z-10 px-5 py-2 rounded-full text-sm font-medium transition-colors duration-300 ${
          media === 'on' ? 'text-white' : 'text-ash hover:text-cream'
        }`}
      >
        Mídia ON
      </button>
      <button
        onClick={() => setMedia('off')}
        className={`relative z-10 px-5 py-2 rounded-full text-sm font-medium transition-colors duration-300 ${
          media === 'off' ? 'text-white' : 'text-ash hover:text-cream'
        }`}
      >
        Mídia OFF
      </button>
    </div>
  )
}
