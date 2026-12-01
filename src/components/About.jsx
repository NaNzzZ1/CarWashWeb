import { useState } from 'react'
import { ABOUT_IMAGE, ADVANTAGES, BUSINESS_INFO } from '../config'
import { SectionHeader, btnSecondary, container, sectionPad, scrollToId } from '../ui'

function About() {
  const [hasImage, setHasImage] = useState(Boolean(ABOUT_IMAGE))

  return (
    <section id="about" className={`${sectionPad} bg-bay-950`}>
      <div className={`${container} grid grid-cols-1 gap-12 lg:gap-20 items-start ${hasImage ? 'lg:grid-cols-[5fr_6fr]' : ''}`}>
        {hasImage && (
        <div className="overflow-hidden rounded-2xl border border-line aspect-[4/5] bg-bay-850">
          <img
            src={ABOUT_IMAGE}
            alt="Mobil yang sedang dirawat di Bright Auto Spa"
            loading="lazy"
            width="1200"
            height="1500"
            onError={() => setHasImage(false)}
            className="h-full w-full object-cover"
          />
        </div>
        )}

        <div className="lg:pt-8">
          <SectionHeader
            eyebrow="Tentang kami"
            title={`${BUSINESS_INFO.name}, tempat cuci dan perawatan kendaraan di ${BUSINESS_INFO.area}`}
            lead={BUSINESS_INFO.description}
          />

          <dl className="-mt-4 divide-y divide-line border-y border-line">
            {ADVANTAGES.map((item) => (
              <div key={item.title} className="grid grid-cols-1 sm:grid-cols-[220px_1fr] gap-1 sm:gap-6 py-4">
                <dt className="text-[15px] font-medium text-fg">{item.title}</dt>
                <dd className="text-[15px] leading-6 text-fg-2">{item.description}</dd>
              </div>
            ))}
          </dl>

          <button type="button" onClick={() => scrollToId('booking')} className={`${btnSecondary} mt-10`}>
            Booking sekarang
          </button>
        </div>
      </div>
    </section>
  )
}

export default About
