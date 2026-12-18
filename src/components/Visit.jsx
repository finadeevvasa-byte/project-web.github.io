import { useState } from 'react'
import { animals } from '../animals'
import { Icon, Paw } from './Icon'
import './visit.css'

const amenities = [
  ['coffee', 'Кафе у пруда'], ['tree', 'Дорожки в тени'], ['drop', 'Питьевые фонтанчики'], ['cross', 'Медпункт у входа'],
  ['bench', 'Места для отдыха'], ['basket', 'Магазин сувениров'], ['book', 'Детская библиотека'], ['map', 'Схемы на развилках']
]

const rules = [
  ['Угощения оставьте себе', 'У каждого животного свой рацион. Даже дольку яблока лучше оставить в рюкзаке.'],
  ['Отключите вспышку', 'У стекла поднесите камеру ближе к поверхности. Так на снимке будет меньше бликов.'],
  ['Говорите потише', 'Если зверёк спрятался, загляните к нему позже. Хлопать и стучать по стеклу нельзя.'],
  ['Оставайтесь за оградой', 'Наблюдайте с площадки. Не протягивайте руки или телефон сквозь решётку.'],
  ['Будьте рядом с детьми', 'Детям до 14 лет нужен взрослый. Не сажайте ребёнка на ограждение вольера.'],
  ['Самокат оставьте у входа', 'Велосипед и самокат можно пристегнуть на стоянке у главных ворот.'],
  ['Гуляйте без питомцев', 'Домашних животных в парк не пускают. Собака-проводник может пройти с хозяином.'],
  ['Берегите парк', 'На развилках есть урны для мусора. Ветки и цветы оставьте расти на своих местах.']
]

const zones = [
  ['Бамбуковая роща', 25, 28, 'От входа сверните налево за деревянным мостом. С площадки у ручья видно оба вольера.'],
  ['Саванна', 73, 25, 'За кафе поднимитесь по пологой дорожке. Верхняя площадка выходит к жирафам.'],
  ['Тропики', 76, 68, 'Поверните направо от входа и пройдите мимо магазина. Вход в павильон под зелёной крышей.'],
  ['У воды', 29, 67, 'Идите от касс вдоль левого берега. Лучший вид на птиц открывается с мостика.']
]

const prices = [
  ['Детский', 350, 'С 4 до 13 лет включительно', 'В сопровождении взрослого'],
  ['Взрослый', 650, 'Для гостей от 14 лет', 'Все открытые павильоны'],
  ['Семейный', 1700, 'Двое взрослых и двое детей', 'Для детей от 4 до 13 лет']
]

const meals = [
  ['10:30', 'Сурикаты', 'Саванна', 'sand'],
  ['12:00', 'Жираф', 'Саванна', 'feeding'],
  ['15:30', 'Красные панды', 'Бамбуковая роща', 'pandas']
]

function About() {
  return (
    <section className="wrap section" id="about">
      <div className="about">
        <div>
          <h2>На берегу лесного озера</h2>
          <p>Когда-то здесь была маленькая станция юннатов. В старом домике у воды до сих пор собирается кружок, а вокруг озера вырос «Дикий берег».</p>
          <p>Петля дорожек ведёт через четыре зоны. Выйдите к озеру утром, пока фламинго бродят у самого мостика. До обеда как раз хватит времени обойти весь парк.</p>
        </div>
        <img src="./images/zoo.webp" alt="Дорожка вдоль берега озера" loading="lazy" />
      </div>
      <dl className="facts">
        {[['2008', 'год открытия'], ['12 га', 'территория'], ['4', 'зоны парка'], ['2 км', 'длина маршрута'], ['3', 'открытых кормления'], ['2 ч', 'на прогулку']].map(([value, label]) =>
          <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
      </dl>
      <ul className="amenities">
        {amenities.map(([icon, label]) => <li key={icon}><Icon name={icon} size={32} />{label}</li>)}
      </ul>
    </section>
  )
}

function ParkMap({ open }) {
  const [selected, setSelected] = useState(0)
  const [name, , , route] = zones[selected]
  return (
    <section id="map" className="map section">
      <div className="wrap map-layout">
        <div className="map-copy">
          <h2>Карта зоопарка</h2>
          <p>Выберите зону на схеме или в списке.</p>
          <div className="map-tabs">
            {zones.map(([label], i) => <button type="button" key={label} onClick={() => setSelected(i)}
              aria-pressed={selected === i}>{i + 1}. {label}</button>)}
          </div>
          <div aria-live="polite">
            <p>{route}</p>
            <div className="map-links">
              {animals.filter(animal => animal.zone === name).map(animal =>
                <button className="text-link" type="button" key={animal.id} onClick={event => open(animal.id, event)}>{animal.name}</button>)}
            </div>
          </div>
        </div>
        <div className="park">
          <img src="./map.svg" alt="План парка с дорожкой вокруг пруда. Вход снизу." loading="lazy" />
          {zones.map(([label, x, y], i) => (
            <button key={label} type="button" aria-label={label} aria-pressed={selected === i}
              onClick={() => setSelected(i)} style={{ left: x + '%', top: y + '%' }}>{i + 1}</button>
          ))}
          <strong>Вход</strong>
        </div>
      </div>
    </section>
  )
}

function Tickets({ open }) {
  const [counts, setCounts] = useState([0, 0, 0])
  const total = counts.reduce((sum, count, i) => sum + count * prices[i][1], 0)
  function update(index, diff) {
    setCounts(counts.map((value, i) => i === index ? value + diff : value))
  }
  function ask(event) {
    const selection = prices.map(([label], i) => counts[i] ? label + ' × ' + counts[i] : '').filter(Boolean)
    open('contact', event, total ? selection.join(', ') + ' — ' + total + ' ₽' : 'Вопрос о билетах')
  }
  return (
    <section id="tickets" className="section wrap">
      <h2>Билеты и цены</h2>
      <p className="intro">В кассе с 9:00 до 18:00. Детям до 4 лет вход бесплатный.</p>
      <div className="three-col tickets">
        {prices.map(([name, price, age, note], i) =>
          <div key={name} className="ticket">
            <Icon name="ticket" size={32} />
            <h3>{name}</h3>
            <strong>{price} ₽</strong>
            <p>{age}</p><p>{note}</p>
            <div className="counter">
              <button className="circle" type="button" aria-label={'Убрать билет «' + name + '»'} disabled={!counts[i]}
                onClick={() => update(i, -1)}><Icon name="minus" size={18} /></button>
              <output aria-label={name}>{counts[i]}</output>
              <button className="circle" type="button" aria-label={'Добавить билет «' + name + '»'} disabled={counts[i] >= 20}
                onClick={() => update(i, 1)}><Icon name="plus" size={18} /></button>
            </div>
          </div>)}
      </div>
      <div className="total">
        <p aria-live="polite">{total ? <strong>Итого {total.toLocaleString('ru-RU')} ₽</strong> : 'Выберите количество билетов, чтобы рассчитать стоимость.'}</p>
        <button className="button dark" type="button" onClick={ask}>Задать вопрос о билетах</button>
      </div>
    </section>
  )
}

function Feeding() {
  return (
    <section className="section wrap" id="feeding">
      <h2>Расписание кормлений</h2>
      <p className="intro">Каждый день наши сотрудники показывают, чем обедают обитатели парка. Приходите за пять минут до начала, запись не нужна.</p>
      <div className="three-col meals">
        {meals.map(([time, name, zone, photo]) =>
          <article key={name}>
            <img loading="lazy" src={'./images/' + photo + '.webp'} alt="" />
            <div><time>{time}</time><h3>{name}</h3><p>{zone}</p></div>
          </article>)}
      </div>
    </section>
  )
}

export default function Visit({ open }) {
  return (
    <>
      <About />
      <ParkMap open={open} />
      <Tickets open={open} />
      <Feeding />
      <section id="rules" className="wrap section">
        <h2 className="section-title">Правила прогулки</h2>
        <div className="rules">
          {rules.map(([title, text]) =>
            <article key={title}><Paw size={28} /><h3>{title}</h3><p>{text}</p></article>)}
        </div>
      </section>
    </>
  )
}
