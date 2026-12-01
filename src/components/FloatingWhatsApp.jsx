import { WHATSAPP_BASE_URL } from '../config'
import { WhatsAppGlyph } from '../ui'

const FloatingWhatsApp = () => {
  return (
    <a
      href={WHATSAPP_BASE_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat WhatsApp"
      title="Chat WhatsApp"
      className="fixed right-5 sm:right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full border border-line-strong bg-bay-800 text-[#4cc38a] shadow-[0_12px_32px_-8px_rgba(0,0,0,0.7),inset_0_1px_0_rgba(255,255,255,0.08)] hover:bg-bay-700 active:scale-[0.96] transition-[background-color,transform] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60"
      style={{ bottom: 'calc(max(1.5rem, env(safe-area-inset-bottom)) + 0.5rem)' }}
    >
      <WhatsAppGlyph size={24} />
    </a>
  )
}

export default FloatingWhatsApp
