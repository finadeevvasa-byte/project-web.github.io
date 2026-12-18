import { useRef, useState } from 'react'
import { animals } from '../animals'
import { Icon } from './Icon'
import './animals.css'

export default function Animals({ open }) {
  const [all, setAll] = useState(false)
  const track = useRef(null)

  function slide(direction) {
    const list = track.current
    const step = list.children[1].offsetLeft - list.children[0].offsetLeft
    const last = list.scrollWidth - list.clientWidth
    let left = list.scrollLeft + direction * step
    if (direction > 0 && list.scrollLeft >= last - 2) left = 0
    if (direction < 0 && list.scrollLeft <= 2) left = last
    list.scrollTo({ left, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
  }

  return (
    <section className="wrap section animals" id="animals">
      <div className="animals-heading">
        <h2>Наши животные
          <svg viewBox="0 0 44 42" aria-hidden="true">
            <path d="M3 21Q2 10 7 2Q12-1 10 6L6 21Q4 24 3 21M14 28Q13 26 26 11Q34 4 32 12L18 28Q15 30 14 28M22 36Q30 31 41 31Q44 34 39 36L22 40Q20 39 22 36" />
          </svg>
        </h2>
        <button type="button" className="text-link" aria-expanded={all} onClick={() => {
          track.current.scrollLeft = 0
          setAll(!all)
        }}>{all ? 'Свернуть' : 'Все животные'}</button>
        {!all && <div className="arrows">
          <button type="button" className="circle" aria-label="Предыдущие животные" onClick={() => slide(-1)}><Icon name="prev" /></button>
          <button type="button" className="circle" aria-label="Следующие животные" onClick={() => slide(1)}><Icon name="next" /></button>
        </div>}
      </div>
      <div ref={track} className={'animal-list' + (all ? ' all' : '')}>
        {animals.map(animal => (
          <button className="animal" key={animal.id} type="button" onClick={event => open(animal.id, event)}>
            <img src={'./images/' + animal.id + '.webp'} alt="" />
            <span>{animal.name}<small>{animal.area}</small></span>
          </button>
        ))}
      </div>
    </section>
  )
}
