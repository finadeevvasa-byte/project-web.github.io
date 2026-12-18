import { Icon, Logo } from './Icon'
import ContactForm from './ContactForm'

export default function Footer() {
  return (
    <footer id="contacts">
      <div className="wrap section footer-top">
        <div>
          <h2>Связь с нами</h2>
          <p>Собираетесь на экскурсию с классом или хотите узнать, где сегодня прячется Ириска? Напишите нам.</p>
          <ul>
            <li><Icon name="pin" />г. Луговск, Озёрная аллея, 8</li>
            <li><Icon name="clock" />Ежедневно с 9:00 до 19:00</li>
            <li><Icon name="phone" />+7 (000) 123-45-67</li>
            <li><Icon name="mail" />park@dikiy-bereg.example</li>
          </ul>
        </div>
        <ContactForm />
      </div>
      <div className="wrap footer-bottom">
        <Logo />
        <p>Учебный проект. Зоопарк, его сотрудники, контакты, партнёры и отзывы вымышлены.</p>
        <a className="text-link" href="#top">Наверх</a>
      </div>
    </footer>
  )
}
