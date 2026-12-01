import { SERVICES, formatRupiah } from '../config'
import { SectionHeader, container, sectionPad, scrollToId } from '../ui'

const groups = [
  { category: 'MOBIL', title: 'Mobil' },
  { category: 'MOTOR', title: 'Motor' },
]

// One line of the price board: name, dotted leader, price
const ServiceRow = ({ service }) => {
  const handleSelect = () => {
    window.dispatchEvent(new CustomEvent('selectService', { detail: service }))
    scrollToId('booking')
  }

  return (
    <li>
      <button
        type="button"
        onClick={handleSelect}
        aria-label={`Pilih ${service.name}, ${formatRupiah(service.price)}`}
        className="group w-full text-left px-5 py-5 sm:px-6 rounded-lg hover:bg-bay-800/70 transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60"
      >
        <div className="flex items-baseline gap-3">
          <span className="text-[17px] font-medium text-fg">{service.name}</span>
          {service.popular && (
            <span className="text-xs text-fg-2 border border-line-strong rounded px-1.5 py-0.5">Populer</span>
          )}
          <span aria-hidden="true" className="flex-1 min-w-4 border-b border-dotted border-fg-3/40" />
          <span className="font-mono text-[17px] tabular-nums text-gold">{formatRupiah(service.price)}</span>
        </div>
        <div className="mt-2 flex items-baseline justify-between gap-6">
          <p className="text-[15px] leading-6 text-fg-2 max-w-md">{service.description}</p>
          <span className="font-mono text-sm tabular-nums text-fg-3 whitespace-nowrap">{service.duration}</span>
        </div>
        <span className="mt-3 inline-block text-sm text-fg-3 group-hover:text-fg transition-colors duration-150 ease-out">
          Pilih layanan →
        </span>
      </button>
    </li>
  )
}

const Services = () => {
  return (
    <section id="services" className={`${sectionPad} bg-bay-900`}>
      <div className={container}>
        <SectionHeader
          eyebrow="Layanan"
          title="Daftar harga"
          lead="Pilih satu layanan untuk langsung mengisi form booking"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {groups.map(({ category, title }) => (
            <div key={category} className="rounded-2xl border border-line bg-bay-850 p-2">
              <h3 className="px-5 sm:px-6 pt-4 pb-2 text-sm text-fg-3">{title}</h3>
              <ul className="divide-y divide-line">
                {SERVICES.filter((s) => s.category === category).map((service) => (
                  <ServiceRow key={service.id} service={service} />
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
