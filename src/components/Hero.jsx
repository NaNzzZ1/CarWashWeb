import { HERO_IMAGE, WHATSAPP_BASE_URL, SERVICES, BUSINESS_INFO, formatRupiah } from '../config'
import { btnPrimary, btnSecondary, container, scrollToId, WhatsAppGlyph } from '../ui'

const fromPrice = (category) =>
  formatRupiah(Math.min(...SERVICES.filter((s) => s.category === category).map((s) => s.price)))

const facts = [
  { label: 'Cuci mobil mulai', value: fromPrice('MOBIL') },
  { label: 'Cuci motor mulai', value: fromPrice('MOTOR') },
  { label: `Buka ${BUSINESS_INFO.operatingDays.toLowerCase()}`, value: BUSINESS_INFO.operatingTime },
]

const Hero = () => {
  return (
    <section
      id="home"
      className="relative flex flex-col overflow-hidden bg-bay-900"
      style={{ minHeight: 'max(640px, min(100svh, 1000px))' }}
    >
      {/* Scene: a washed bonnet under the bay light */}
      <img
        src={HERO_IMAGE}
        alt="Kap mobil gelap yang baru dicuci, dengan butiran air di bawah lampu tempat cuci"
        width="2720"
        height="1536"
        fetchpriority="high"
        onError={(e) => { e.currentTarget.style.display = 'none' }}
        className="absolute inset-0 h-full w-full object-cover object-[72%_center]"
      />
      {/* Fade the scene into the page color so text sits on calm space */}
      <div className="absolute inset-0 bg-gradient-to-r from-bay-900 via-bay-900/75 to-bay-900/0 md:via-bay-900/40" />
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-bay-900/80 to-bay-900/0" />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-bay-900 to-bay-900/0" />

      <div className={`relative z-10 flex-1 flex items-center w-full ${container} pt-28 pb-12 sm:pt-32`}>
        <div className="max-w-xl animate-rise">
          <p className="text-sm text-fg-2">
            {BUSINESS_INFO.tagline} di {BUSINESS_INFO.area}
          </p>
          <h1 className="mt-4 text-[40px] sm:text-[56px] lg:text-[64px] leading-[1.04] font-medium tracking-[-0.03em] text-fg">
            Mobil dan motor bersih, mengkilap, siap jalan
          </h1>
          <p className="mt-6 max-w-[34rem] text-lg leading-[1.6] text-fg-2">
            Dikerjakan tim profesional dengan produk berkualitas. Pilih layanan,
            tentukan jam, lalu konfirmasi lewat WhatsApp.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-3">
            <button type="button" onClick={() => scrollToId('booking')} className={btnPrimary}>
              Booking sekarang
            </button>
            <a href={WHATSAPP_BASE_URL} target="_blank" rel="noopener noreferrer" className={btnSecondary}>
              <WhatsAppGlyph size={16} className="text-fg-2" />
              Chat WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Price board edge, rising from the bottom of the scene */}
      <div className={`relative z-10 w-full ${container}`}>
        <dl className="grid grid-cols-3 rounded-t-2xl border border-b-0 border-line bg-bay-850/90 supports-[backdrop-filter]:backdrop-blur-md">
          {facts.map((fact, i) => (
            <div key={fact.label} className={`px-4 py-5 sm:px-8 sm:py-6 ${i > 0 ? 'border-l border-line' : ''}`}>
              <dt className="text-xs sm:text-sm text-fg-3">{fact.label}</dt>
              <dd className="mt-1 font-mono text-[13px] sm:text-base tabular-nums text-fg">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

export default Hero
