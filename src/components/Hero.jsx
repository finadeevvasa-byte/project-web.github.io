import { useRef, useState } from 'react'
import Header from './Header'
import { Icon } from './Icon'
import './hero.css'

export default function Hero({ open }) {
  const video = useRef(null)
  const [playing, setPlaying] = useState(false)

  function toggleVideo() {
    if (video.current.paused) video.current.play().catch(() => setPlaying(false))
    else video.current.pause()
  }

  return (
    <div className="hero" id="top">
      <video muted loop playsInline poster="./images/forest.webp" ref={video} aria-hidden="true"
        autoPlay={!matchMedia('(prefers-reduced-motion: reduce)').matches}
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}>
        <source src="./video.mp4" type="video/mp4" />
      </video>
      <Header open={open} />
      <div className="wrap hero-inner">
        <div className="hero-text">
          <div className="hours"><Icon name="clock" size={20} />Ежедневно с 9:00 до 19:00</div>
          <h1>Ближе к дикой<br /><span>природе
            <svg viewBox="0 0 370 24" aria-hidden="true">
              <path d="M4 18Q77 5 170 3T350 9l-17 1 36 5C241 6 151 12 36 21l9-3-43 4 13-4Z" />
              <path d="M95 19Q250 4 333 16L262 14Q160 15 95 19Z" />
            </svg>
          </span></h1>
          <p>Прогуляйтесь по тенистым тропам, загляните к&nbsp;красным пандам и успейте к обеду жирафа.</p>
          <div className="hero-actions">
            <a className="button" href="#tickets"><Icon name="ticket" />Билеты и цены</a>
            <a className="button outline" href="#map"><Icon name="map" />Карта зоопарка</a>
          </div>
        </div>
        <div className="video-controls">
          <button type="button" className="species" onClick={event => open('tiger', event)}>
            Амурский тигр<em>Panthera tigris altaica</em>
          </button>
          <button type="button" className="circle" onClick={toggleVideo}
            aria-label={playing ? 'Приостановить видео' : 'Включить видео'}>
            <Icon name={playing ? 'pause' : 'play'} size={20} />
          </button>
        </div>
      </div>
    </div>
  )
}
