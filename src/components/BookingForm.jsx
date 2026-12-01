import { useState, useEffect, useMemo } from 'react'
import { WHATSAPP_NUMBER, SERVICES, BUSINESS_INFO, formatRupiah } from '../config'
import { btnPrimary, btnSecondary, container, sectionPad, SectionHeader, WhatsAppGlyph } from '../ui'

const vehicleLabel = { mobil: 'Mobil', motor: 'Motor' }

const formatDate = (value) =>
  value
    ? new Date(`${value}T00:00:00`).toLocaleDateString('id-ID', {
        weekday: 'short',
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      })
    : ''

// The booking as a wash ticket. Fills in live while the form is typed.
function Ticket({ nama, nomor, kendaraan, service, tanggal, jam, catatan }) {
  const rows = [
    { label: 'Nama', value: nama.trim() },
    { label: 'WhatsApp', value: nomor.trim(), mono: true },
    { label: 'Kendaraan', value: vehicleLabel[kendaraan] },
    { label: 'Layanan', value: service?.name },
    { label: 'Jadwal', value: tanggal && jam ? `${formatDate(tanggal)}, ${jam}` : formatDate(tanggal) || jam, mono: true },
    { label: 'Catatan', value: catatan.trim() },
  ]

  return (
    <div className="relative rounded-2xl border border-line bg-bay-850 shadow-[0_24px_48px_-24px_rgba(0,0,0,0.6)]">
      <div className="flex items-baseline justify-between px-6 pt-6 pb-5">
        <span className="text-[15px] font-semibold tracking-[-0.01em] text-fg">{BUSINESS_INFO.name}</span>
        <span className="font-mono text-xs text-fg-3">Tiket booking</span>
      </div>

      <dl className="px-6 pb-6 space-y-3">
        {rows.map((row) => (
          <div key={row.label} className="grid grid-cols-[88px_1fr] gap-4 text-[15px] leading-6">
            <dt className="text-fg-3">{row.label}</dt>
            <dd className={`break-words ${row.value ? 'text-fg' : 'text-fg-3'} ${row.mono ? 'font-mono text-sm leading-6 tabular-nums' : ''}`}>
              {row.value || '—'}
            </dd>
          </div>
        ))}
      </dl>

      {/* Perforation */}
      <div aria-hidden="true" className="relative h-0">
        <span className="absolute -left-3 -top-3 h-6 w-6 rounded-full border border-line bg-bay-900 [clip-path:inset(0_0_0_50%)]" />
        <span className="absolute -right-3 -top-3 h-6 w-6 rounded-full border border-line bg-bay-900 [clip-path:inset(0_50%_0_0)]" />
        <div className="mx-6 border-t border-dashed border-line-strong" />
      </div>

      <div className="flex items-end justify-between px-6 pt-5 pb-6">
        <div>
          <p className="text-sm text-fg-3">Total</p>
          <p className="mt-1 font-mono text-[28px] leading-none tabular-nums text-gold">
            {service ? formatRupiah(service.price) : 'Rp —'}
          </p>
        </div>
        <p className="font-mono text-sm tabular-nums text-fg-3">{service?.duration}</p>
      </div>
    </div>
  )
}

function BookingForm() {
  const today = useMemo(() => {
    const d = new Date()
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
  }, [])

  const [nama, setNama] = useState('')
  const [nomor, setNomor] = useState('')
  const [kendaraan, setKendaraan] = useState('')
  const [serviceId, setServiceId] = useState('')
  const [tanggal, setTanggal] = useState('')
  const [jam, setJam] = useState('')
  const [catatan, setCatatan] = useState('')

  const [error, setError] = useState('')
  const [showSummary, setShowSummary] = useState(false)

  const filteredServices = useMemo(() => {
    if (!kendaraan) return []
    const target = kendaraan === 'mobil' ? 'MOBIL' : 'MOTOR'
    return SERVICES.filter((s) => s.category === target)
  }, [kendaraan])

  const service = SERVICES.find((s) => s.id === serviceId)

  // A service picked on the price board fills in vehicle and service
  useEffect(() => {
    const handleSelectService = (event) => {
      const picked = event.detail
      if (!picked?.id) return
      setKendaraan(picked.category === 'MOBIL' ? 'mobil' : 'motor')
      setServiceId(picked.id)
      setShowSummary(false)
    }
    window.addEventListener('selectService', handleSelectService)
    return () => window.removeEventListener('selectService', handleSelectService)
  }, [])

  useEffect(() => {
    if (!error) return
    const timer = setTimeout(() => setError(''), 4000)
    return () => clearTimeout(timer)
  }, [error])

  const handleKendaraan = (value) => {
    setKendaraan(value)
    setServiceId('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!nama.trim() || !nomor.trim() || !kendaraan || !service || !tanggal || !jam) {
      setError('Lengkapi semua kolom yang wajib diisi')
      return
    }
    setError('')
    setShowSummary(true)
    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const handleConfirmWhatsApp = () => {
    const message = `Halo Bright Auto Spa, saya ingin melakukan booking.

Nama: ${nama}
No. WhatsApp: ${nomor}
Kendaraan: ${vehicleLabel[kendaraan]}
Layanan: ${service.name} - ${formatRupiah(service.price)}
Tanggal: ${formatDate(tanggal)}
Jam: ${jam}
Catatan: ${catatan || '-'}

Mohon konfirmasi booking saya. Terima kasih.`
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  // 16px text on every field keeps iOS Safari from zooming on focus
  const inputClass =
    'w-full h-12 px-4 rounded-[10px] bg-bay-800 border border-line text-base text-fg placeholder:text-fg-3 transition-[border-color,box-shadow] duration-150 ease-out hover:border-line-strong focus:outline-none focus:border-gold/60 focus:ring-2 focus:ring-gold/25 disabled:opacity-50 disabled:cursor-not-allowed'
  const labelClass = 'block mb-2 text-sm font-medium text-fg-2'

  const ticket = (
    <Ticket nama={nama} nomor={nomor} kendaraan={kendaraan} service={service} tanggal={tanggal} jam={jam} catatan={catatan} />
  )

  if (showSummary) {
    return (
      <section id="booking" className={`${sectionPad} bg-bay-900 scroll-mt-16`}>
        <div className={`${container} grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-12 lg:gap-16 items-center`}>
          <div className="animate-rise">
            <SectionHeader
              eyebrow="Konfirmasi booking"
              title="Periksa lagi sebelum dikirim"
              lead="Tiket ini akan dikirim sebagai pesan WhatsApp. Tim kami membalas untuk mengonfirmasi jadwalnya"
            />
            <div className="flex flex-col sm:flex-row gap-3 -mt-4">
              <button type="button" onClick={handleConfirmWhatsApp} className={btnPrimary}>
                <WhatsAppGlyph size={16} />
                Konfirmasi via WhatsApp
              </button>
              <button type="button" onClick={() => setShowSummary(false)} className={btnSecondary}>
                Ubah booking
              </button>
            </div>
          </div>
          <div className="animate-rise">{ticket}</div>
        </div>
      </section>
    )
  }

  return (
    <section id="booking" className={`${sectionPad} bg-bay-900 scroll-mt-16`}>
      <div className={container}>
        <SectionHeader eyebrow="Booking" title="Pesan jadwal cuci" lead="Isi form ini, tiketnya langsung terbentuk di sebelah" />

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-12 lg:gap-16 items-start">
          <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6">
            {error && (
              <div role="alert" className="md:col-span-2 rounded-[10px] border border-[#e5484d]/30 bg-[#e5484d]/10 px-4 py-3 text-[15px] text-[#f2a5a7]">
                {error}
              </div>
            )}

            <div>
              <label htmlFor="nama" className={labelClass}>Nama lengkap</label>
              <input id="nama" type="text" autoComplete="name" value={nama} onChange={(e) => setNama(e.target.value)} placeholder="Nama Anda" required className={inputClass} />
            </div>

            <div>
              <label htmlFor="nomor" className={labelClass}>Nomor WhatsApp</label>
              <input id="nomor" type="tel" autoComplete="tel" inputMode="tel" value={nomor} onChange={(e) => setNomor(e.target.value)} placeholder="0812 3456 7890" required className={`${inputClass} font-mono tabular-nums`} />
            </div>

            <fieldset>
              <legend className={labelClass}>Jenis kendaraan</legend>
              <div className="grid grid-cols-2 gap-1 p-1 h-12 rounded-[10px] bg-bay-800 border border-line">
                {['mobil', 'motor'].map((v) => (
                  <label
                    key={v}
                    className={`flex items-center justify-center rounded-md text-[15px] cursor-pointer transition-colors duration-150 ease-out has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-gold/60 ${
                      kendaraan === v
                        ? 'bg-bay-700 text-fg shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]'
                        : 'text-fg-2 hover:text-fg'
                    }`}
                  >
                    <input type="radio" name="kendaraan" value={v} checked={kendaraan === v} onChange={() => handleKendaraan(v)} className="sr-only" />
                    {vehicleLabel[v]}
                  </label>
                ))}
              </div>
            </fieldset>

            <div>
              <label htmlFor="layanan" className={labelClass}>Layanan</label>
              <select id="layanan" value={serviceId} onChange={(e) => setServiceId(e.target.value)} required disabled={!kendaraan} className={inputClass}>
                <option value="" disabled>
                  {kendaraan ? 'Pilih layanan' : 'Pilih kendaraan dulu'}
                </option>
                {filteredServices.map((s) => (
                  <option key={s.id} value={s.id}>
                    {`${s.name} · ${formatRupiah(s.price)}`}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="tanggal" className={labelClass}>Tanggal</label>
              <input id="tanggal" type="date" value={tanggal} onChange={(e) => setTanggal(e.target.value)} min={today} required className={inputClass} />
            </div>

            <div>
              <label htmlFor="jam" className={labelClass}>Jam</label>
              <input id="jam" type="time" min="08:00" max="21:00" value={jam} onChange={(e) => setJam(e.target.value)} required className={inputClass} />
            </div>

            <div className="md:col-span-2">
              <label htmlFor="catatan" className={labelClass}>
                Catatan <span className="font-normal text-fg-3">opsional</span>
              </label>
              <textarea id="catatan" value={catatan} onChange={(e) => setCatatan(e.target.value)} rows={3} placeholder="Misalnya: ada noda getah di kap mesin" className={`${inputClass} h-auto py-3 resize-y`} />
            </div>

            <div className="md:col-span-2">
              <button type="submit" className={`${btnPrimary} w-full sm:w-auto`}>
                Lanjut ke konfirmasi
              </button>
            </div>
          </form>

          <div className="lg:sticky lg:top-24">{ticket}</div>
        </div>
      </div>
    </section>
  )
}

export default BookingForm
