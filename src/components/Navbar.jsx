import { useState, useEffect } from 'react'
import { BUSINESS_INFO } from '../config'
import { Icon, focusRing, scrollToId } from '../ui'

const navLinks = [
  { label: 'Home', id: 'home' },
  { label: 'Layanan', id: 'services' },
  { label: 'Booking', id: 'booking' },
  { label: 'Tentang kami', id: 'about' },
  { label: 'Kontak', id: 'contact' },
]

const Navbar = () => {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const go = (id) => {
    setOpen(false)
    scrollToId(id)
  }

  const solid = scrolled || open

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-50 border-b transition-[background-color,border-color] duration-200 ease-out ${
        solid
          ? 'bg-bay-900/95 supports-[backdrop-filter]:bg-bay-900/80 supports-[backdrop-filter]:backdrop-blur-md border-line'
          : 'bg-transparent border-transparent'
      }`}
      style={{ paddingTop: 'env(safe-area-inset-top)' }}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        <button
          type="button"
          onClick={() => go('home')}
          className={`text-[17px] font-semibold tracking-[-0.01em] text-fg rounded-md ${focusRing}`}
        >
          {BUSINESS_INFO.name}
        </button>

        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => go(link.id)}
              className={`h-9 px-3 rounded-lg text-[15px] text-fg-2 hover:text-fg hover:bg-bay-800/60 transition-colors duration-150 ease-out ${focusRing}`}
            >
              {link.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => go('booking')}
          className={`hidden lg:inline-flex items-center h-9 px-4 rounded-lg bg-gold text-bay-950 text-sm font-medium hover:bg-gold-light active:scale-[0.98] transition-[background-color,transform] duration-150 ease-out ${focusRing}`}
        >
          Booking
        </button>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className={`lg:hidden -mr-2 p-2 rounded-lg text-fg hover:bg-bay-800 transition-colors duration-150 ease-out ${focusRing}`}
          aria-label={open ? 'Tutup menu' : 'Buka menu'}
          aria-expanded={open}
        >
          <Icon name={open ? 'x' : 'menu'} size={20} />
        </button>
      </div>

      {open && (
        <div
          className="lg:hidden border-t border-line animate-rise"
          style={{ paddingBottom: 'env(safe-area-inset-bottom)', animationDuration: '200ms' }}
        >
          <div className="px-5 sm:px-8 py-3 flex flex-col gap-1">
            {navLinks.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => go(link.id)}
                className={`h-11 px-3 text-left rounded-lg text-[15px] text-fg-2 hover:text-fg hover:bg-bay-800 transition-colors duration-150 ease-out ${focusRing}`}
              >
                {link.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => go('booking')}
              className={`mt-2 mb-2 h-12 rounded-[10px] bg-gold text-bay-950 text-[15px] font-medium hover:bg-gold-light transition-colors duration-150 ease-out ${focusRing}`}
            >
              Booking
            </button>
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar
