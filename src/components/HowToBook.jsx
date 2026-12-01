import { HOW_TO_BOOK_STEPS } from '../config'
import { SectionHeader, container, sectionPad } from '../ui'

const HowToBook = () => {
  return (
    <section id="how-to-book" className={`${sectionPad} bg-bay-950`}>
      <div className={container}>
        <SectionHeader eyebrow="Cara booking" title="Empat langkah, selesai lewat WhatsApp" />

        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
          {HOW_TO_BOOK_STEPS.map((item) => (
            <li key={item.step} className="border-t border-line-strong pt-5">
              <span className="font-mono text-sm tabular-nums text-fg-3">
                {String(item.step).padStart(2, '0')}
              </span>
              <h3 className="mt-6 text-lg font-medium text-fg">{item.title}</h3>
              <p className="mt-2 text-[15px] leading-6 text-fg-2">{item.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default HowToBook
