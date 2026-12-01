import { WHATSAPP_BASE_URL, WHATSAPP_DISPLAY, BUSINESS_INFO } from '../config'
import { Icon, SectionHeader, btnPrimary, container, sectionPad, WhatsAppGlyph } from '../ui'

const contactInfo = [
  { icon: 'mapPin', label: 'Alamat', value: BUSINESS_INFO.address },
  { icon: 'message', label: 'WhatsApp', value: WHATSAPP_DISPLAY, href: WHATSAPP_BASE_URL, mono: true },
  { icon: 'clock', label: 'Jam buka', value: `${BUSINESS_INFO.operatingDays}, ${BUSINESS_INFO.operatingTime}` },
]

function Contact() {
  return (
    <section id="contact" className={`${sectionPad} bg-bay-900`}>
      <div className={container}>
        <SectionHeader
          eyebrow="Kontak"
          title="Datang langsung atau tanya dulu"
          lead="Kami buka setiap hari. Untuk booking dan pertanyaan layanan, chat WhatsApp paling cepat"
        />

        <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-6">
          <ul className="grid grid-cols-1 sm:grid-cols-2 rounded-2xl border border-line bg-bay-850 overflow-hidden">
            {contactInfo.map((item, i) => {
              const body = (
                <>
                  <Icon name={item.icon} className="text-fg-3 mt-0.5" />
                  <div className="min-w-0">
                    <div className="text-sm text-fg-3">{item.label}</div>
                    <div className={`mt-1 text-fg break-words ${item.mono ? 'font-mono text-[15px] tabular-nums' : 'text-base'}`}>
                      {item.value}
                    </div>
                  </div>
                </>
              )
              const cell = `flex gap-3 p-6 border-line ${i > 0 ? 'border-t' : ''} ${i === 1 ? 'sm:border-t-0' : ''} ${i % 2 === 1 ? 'sm:border-l' : ''}`
              return (
                <li key={item.label} className="contents">
                  {item.href ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${cell} hover:bg-bay-800/70 transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-gold/60`}
                    >
                      {body}
                    </a>
                  ) : (
                    <div className={cell}>{body}</div>
                  )}
                </li>
              )
            })}
          </ul>

          <div className="flex flex-col justify-between gap-8 rounded-2xl border border-line bg-bay-850 p-8">
            <div>
              <h3 className="text-2xl font-medium tracking-[-0.01em] text-fg">Booking atau konsultasi</h3>
              <p className="mt-3 text-[15px] leading-6 text-fg-2">
                Kirim pesan untuk memesan jadwal atau menanyakan layanan yang cocok untuk kendaraan Anda
              </p>
            </div>
            <a href={WHATSAPP_BASE_URL} target="_blank" rel="noopener noreferrer" className={`${btnPrimary} self-start`}>
              <WhatsAppGlyph size={16} />
              Chat WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
