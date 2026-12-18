import { useLayoutEffect, useRef, useState } from 'react'
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { useZoo } from '../store'
import { Icon } from './Icon'
import ContactForm from './ContactForm'
import { animals } from '../animals'

export function usePopup() {
  const navigate = useNavigate()
  const location = useLocation()
  const [params] = useSearchParams()
  const popup = params.get('popup')

  function open(key, event, subject) {
    const box = event.currentTarget.getBoundingClientRect()
    const origin = { x: box.left + box.width / 2, y: box.top + box.height / 2 }
    const search = new URLSearchParams(params)
    search.set('popup', key)
    navigate({ search: search.toString(), hash: location.hash }, {
      state: { fromPage: popup ? location.state?.fromPage : true, origin, subject },
      replace: !!popup
    })
  }

  function close() {
    if (location.state?.fromPage) navigate(-1)
    else {
      const search = new URLSearchParams(params)
      search.delete('popup')
      navigate({ search: search.toString(), hash: location.hash }, { replace: true })
    }
  }

  return { popup, open, close, state: location.state }
}

export default function Popup({ articles = [] }) {
  const { popup, state, open, close } = usePopup()
  const dialog = useRef(null)
  const motion = useZoo(store => store.motion)
  const setMotion = useZoo(store => store.setMotion)
  const [content, setContent] = useState(null)
  const item = [...animals, ...articles].find(entry => entry.id === popup)
  const visible = popup === 'contact' || !!item

  useLayoutEffect(() => {
    if (visible) {
      setContent({ popup, item, ...state })
      setMotion('opening')
    } else if (dialog.current?.open) setMotion('closing')
  }, [popup, visible, state, item, setMotion])

  useLayoutEffect(() => {
    if (!content || (motion !== 'opening' && motion !== 'closing')) return
    const element = dialog.current
    const opening = motion === 'opening'
    if (!element.open) {
      element.showModal()
      document.documentElement.style.overflow = 'hidden'
    }
    element.style.transform = 'none'
    const rect = element.getBoundingClientRect()
    const x = content.origin ? content.origin.x - rect.left - rect.width / 2 : 0
    const y = content.origin ? content.origin.y - rect.top - rect.height / 2 : 24
    const duration = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 300
    const start = performance.now()
    let frame

    function animate(time) {
      const t = duration ? Math.max(0, Math.min((time - start) / duration, 1)) : 1
      const progress = opening ? 1 - (1 - t) ** 3 : 1 - t ** 3
      const offset = (1 - progress) * 0.45
      element.style.transform = 'translate(' + x * offset + 'px,' + y * offset + 'px) scale(' + (1 - offset) + ')'
      element.style.setProperty('--opacity', progress)
      if (t < 1) frame = requestAnimationFrame(animate)
      else if (opening) {
        element.style.transform = 'none'
        setMotion('open')
      } else {
        element.close()
        document.documentElement.style.overflow = ''
        setContent(null)
        setMotion('closed')
      }
    }

    animate(start)
    return () => cancelAnimationFrame(frame)
  }, [content, motion, setMotion])

  if (!content) return null
  const current = content.item

  return (
    <dialog ref={dialog} className="popup" aria-labelledby="popup-title"
      onCancel={event => { event.preventDefault(); close() }}
      onClick={event => { if (event.target === dialog.current && motion === 'open') close() }}>
      <div className="popup-body">
        <button className="circle popup-close" type="button" onClick={close} aria-label="Закрыть"><Icon name="close" /></button>
        {!current ? <>
          <h2 id="popup-title">Связь с нами</h2>
          <ContactForm subject={content.subject} />
        </> : <>
          <img src={'./images/' + (current.photo || current.id) + '.webp'} alt="" />
          <h2 id="popup-title">{current.name}</h2>
          <strong>{current.area || current.when}</strong>
          <p>{current.text}</p>
          {current.zone
            ? <p className="location"><Icon name="map" />{current.zone}</p>
            : <button type="button" className="button" onClick={event => open('contact', event, current.name)}>Задать вопрос</button>}
        </>}
      </div>
    </dialog>
  )
}
