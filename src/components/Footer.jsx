import { WHATSAPP_BASE_URL, WHATSAPP_DISPLAY, BUSINESS_INFO } from '../config'
import { Icon, WhatsAppGlyph, container, scrollToId } from '../ui'

const navLinks = [
  { label: 'Home', id: 'home' },
  { label: 'Layanan', id: 'services' },
  { label: 'Booking', id: 'booking' },
  { label: 'Tentang kami', id: 'about' },
  { label: 'Kontak', id: 'contact' },
]

const link = 'text-[15px] text-fg-2 hover:text-fg transition-colors duration-150 ease-out rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60'

function Footer() {
  return (
    <footer className="bg-bay-950 border-t border-line pt-16 pb-10">
      <div className={container}>
        <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr] gap-10">
          <div>
            <p className="text-[17px] font-semibold tracking-[-0.01em] text-fg">{BUSINESS_INFO.name}</p>
            <p className="mt-2 text-[15px] text-fg-2">
              {BUSINESS_INFO.tagline} di {BUSINESS_INFO.area}
            </p>
          </div>

          <div>
            <p className="text-sm text-fg-3 mb-4">Navigasi</p>
            <ul className="space-y-3">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <a
                    href={`#${l.id}`}
                    onClick={(e) => {
                      e.preventDefault()
                      scrollToId(l.id)
                    }}
                    className={link}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm text-fg-3 mb-4">Kontak</p>
            <ul className="space-y-3">
              <li>
                <a href={WHATSAPP_BASE_URL} target="_blank" rel="noopener noreferrer" className={`${link} inline-flex items-center gap-2 font-mono tabular-nums`}>
                  <WhatsAppGlyph size={16} className="text-fg-3" />
                  {WHATSAPP_DISPLAY}
                </a>
              </li>
              <li className="inline-flex items-start gap-2 text-[15px] text-fg-2">
                <Icon name="mapPin" size={16} className="text-fg-3 mt-1" />
                {BUSINESS_INFO.address}
              </li>
            </ul>
          </div>
        </div>

        <p className="mt-16 pt-6 border-t border-line text-sm text-fg-3">
          © 2026 {BUSINESS_INFO.name}. Seluruh hak cipta dilindungi
        </p>
      </div>
    </footer>
  )
}

export default Footer
