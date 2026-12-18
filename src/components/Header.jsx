import { useEffect, useRef, useState } from 'react'
import { Icon, Logo } from './Icon'

const menu = [
  ['О зоопарке', [['about', 'Наш парк'], ['team', 'Команда'], ['reviews', 'Отзывы'], ['partners', 'Партнёры']]],
  ['Животные', 'animals'],
  ['Посетителям', [['tickets', 'Билеты и цены'], ['map', 'Карта зоопарка'], ['feeding', 'Кормления'], ['rules', 'Правила'], ['faq', 'Частые вопросы']]],
  ['События', 'events'],
  ['Контакты', 'contacts']
]

export default function Header({ open }) {
  const [mobile, setMobile] = useState(false)
  const [active, setActive] = useState(null)
  const header = useRef(null)
  const panel = useRef(null)
  const firstRender = useRef(true)

  function closeMenu() {
    setActive(null)
    setMobile(false)
  }

  useEffect(() => {
    function outside(event) {
      if (!header.current.contains(event.target)) closeMenu()
    }
    function keyboard(event) {
      if (event.key === 'Escape') {
        header.current.querySelector('[aria-expanded="true"]')?.focus()
        closeMenu()
      }
    }
    const wide = window.matchMedia('(min-width: 1024px)')
    wide.addEventListener('change', closeMenu)
    document.addEventListener('keydown', keyboard)
    document.addEventListener('pointerdown', outside)
    return () => {
      wide.removeEventListener('change', closeMenu)
      document.removeEventListener('keydown', keyboard)
      document.removeEventListener('pointerdown', outside)
    }
  }, [])

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    if (matchMedia('(min-width: 1024px), (prefers-reduced-motion: reduce)').matches) return
    const animation = panel.current.animate(
      [{ opacity: 0, transform: 'translateY(20px)' }, { opacity: 1, transform: 'translateY(0)' }],
      { duration: 230, easing: 'ease-out', direction: mobile ? 'normal' : 'reverse' }
    )
    return () => animation.cancel()
  }, [mobile])

  return (
    <header ref={header} className={mobile ? 'navbar expanded' : 'navbar'}
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) closeMenu() }}
      onClick={event => { if (event.target.closest('a')) closeMenu() }}>
      <div className="wrap nav-row">
        <Logo />
        <nav aria-label="Главное меню" ref={panel} id="navigation">
          {menu.map(([label, target]) => typeof target === 'string'
            ? <a href={'#' + target} key={label}>{label}</a>
            : <div key={label} className="drop"
                onMouseEnter={() => { if (matchMedia('(hover:hover) and (min-width:1024px)').matches) setActive(label) }}
                onMouseLeave={() => { if (!mobile) setActive(null) }}>
                <button aria-expanded={active === label} type="button"
                  onClick={event => {
                    const hover = event.detail && matchMedia('(hover:hover) and (min-width:1024px)').matches
                    setActive(active === label && !hover ? null : label)
                  }}>
                  {label}<Icon name="down" size={16} />
                </button>
                <div className="dropdown">
                  <div>{target.map(([id, text]) => <a key={id} href={'#' + id}>{text}</a>)}</div>
                </div>
              </div>
          )}
          <button type="button" className="button outline" onClick={event => {
            open('contact', event)
            closeMenu()
          }}><Icon name="phone" size={18} />Связь с нами</button>
        </nav>
        <a className="button mobile-tickets" href="#tickets"><Icon name="ticket" size={18} />Билеты</a>
        <button className="hamburger" aria-expanded={mobile} aria-controls="navigation"
          aria-label={mobile ? 'Закрыть меню' : 'Открыть меню'} type="button"
          onClick={() => { setMobile(!mobile); setActive(null) }}>
          <Icon name={mobile ? 'close' : 'menu'} size={26} />
        </button>
      </div>
    </header>
  )
}
