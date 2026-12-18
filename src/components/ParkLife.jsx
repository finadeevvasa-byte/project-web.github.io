import { useState } from 'react'
import { Icon } from './Icon'
import { events, staff, partners, reviews, questions } from '../park'
import './park-life.css'

function Team() {
  const [showAll, setShowAll] = useState(false)
  return (
    <section className="section wrap" id="team">
      <h2 className="section-title">Команда зоопарка</h2>
      <div className="people">
        {staff.slice(0, showAll ? staff.length : 5).map(([name, job], index) =>
          <figure key={name}>
            <img src={'./images/team-' + index + '.webp'} loading="lazy" alt="" />
            <figcaption><strong>{name}</strong>{job}</figcaption>
          </figure>)}
      </div>
      <button type="button" className="button outline team-button" aria-expanded={showAll}
        onClick={() => setShowAll(!showAll)}>{showAll ? 'Свернуть' : 'Вся команда'}</button>
    </section>
  )
}

function Reviews() {
  const [index, setIndex] = useState(0)
  const [quote, author, visit] = reviews[index]
  function shift(step) {
    setIndex((index + step + reviews.length) % reviews.length)
  }
  return (
    <section className="section review-section" id="reviews" aria-label="Отзывы">
      <div className="wrap">
        <h2>Из гостевой книги</h2>
        <div className="reviews">
          <figure key={index} aria-live="polite">
            <blockquote>«{quote}»</blockquote>
            <figcaption><strong>{author}</strong> · {visit}</figcaption>
          </figure>
          <div className="arrows">
            <button type="button" aria-label="Предыдущий отзыв" className="circle" onClick={() => shift(-1)}><Icon name="prev" /></button>
            {index + 1} / {reviews.length}
            <button type="button" aria-label="Следующий отзыв" className="circle" onClick={() => shift(1)}><Icon name="next" /></button>
          </div>
        </div>
      </div>
    </section>
  )
}

function Faq() {
  const [current, setCurrent] = useState(0)
  return (
    <section id="faq" className="section wrap faq">
      <h2 className="section-title">Частые вопросы</h2>
      {questions.map(([question, answer], i) =>
        <div key={question}>
          <h3><button type="button" aria-expanded={current === i} aria-controls={'answer-' + i}
            onClick={() => setCurrent(current === i ? null : i)}>
            {question}<Icon name={current === i ? 'minus' : 'plus'} />
          </button></h3>
          <p hidden={current !== i} id={'answer-' + i}>{answer}</p>
        </div>)}
    </section>
  )
}

export default function ParkLife({ open }) {
  return (
    <>
      <Team />
      <section className="section wrap" id="events">
        <h2>События недели</h2>
        <p className="intro">Прогулки и занятия входят в стоимость входного билета. Расписание повторяется каждую неделю.</p>
        <div className="events">
          {events.map(event =>
            <button key={event.id} type="button" onClick={click => open(event.id, click)}>
              <img src={'./images/' + event.photo + '.webp'} loading="lazy" alt="" />
              <span>{event.when}</span>
              <strong>{event.name}</strong>
            </button>)}
        </div>
      </section>
      <Reviews />
      <section className="section wrap" id="partners">
        <h2 className="section-title">Партнёры парка</h2>
        <ul className="partners">
          {partners.map(([icon, name]) => <li key={name}><Icon name={icon} size={36} />{name}</li>)}
        </ul>
      </section>
      <Faq />
    </>
  )
}
