import { useId, useState } from 'react'
import { useZoo } from '../store'
import { validate } from '../form'
import { Icon } from './Icon'
import './form.css'

const inputs = [
  ['name', 'Ваше имя', 'text', 80],
  ['phone', 'Телефон', 'tel', 30],
  ['email', 'Электронная почта', 'email', 160],
  ['message', 'Ваш комментарий', 'textarea', 1500]
]

export default function ContactForm({ subject = 'Вопрос о зоопарке' }) {
  const id = useId()
  const { fields, consent, status, change, setConsent, submit, reset } = useZoo()
  const [checked, setChecked] = useState(false)
  const errors = checked ? validate(fields, consent) : {}
  const pending = status === 'sending'

  function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const [firstError] = Object.keys(validate(fields, consent))
    if (firstError) {
      setChecked(true)
      form.elements.namedItem(firstError).focus()
      return
    }
    if (form.elements.website.value) return
    setChecked(false)
    submit(subject)
  }

  if (status === 'success') {
    return (
      <div className="success" role="status">
        <Icon name="check" size={40} />
        <h3>Сообщение отправлено</h3>
        <p>Спасибо! Ваш вопрос передан сотрудникам зоопарка.</p>
        <button className="button" type="button" onClick={reset}>Написать ещё</button>
      </div>
    )
  }

  return (
    <form className="contact-form" noValidate onSubmit={handleSubmit} aria-busy={pending}>
      {subject !== 'Вопрос о зоопарке' && <p className="subject">{subject}</p>}
      {inputs.map(([name, label, type, length]) => {
        const Tag = type === 'textarea' ? 'textarea' : 'input'
        return (
          <div key={name}>
            <label className="sr-only" htmlFor={id + name}>{label}</label>
            <Tag id={id + name} name={name} placeholder={label} required disabled={pending}
              type={Tag === 'input' ? type : undefined} maxLength={length}
              autoComplete={name === 'phone' ? 'tel' : name === 'message' ? 'off' : name}
              value={fields[name]} onChange={event => change(name, event.target.value)}
              aria-invalid={!!errors[name]} aria-describedby={errors[name] ? id + name + 'error' : undefined} />
            {errors[name] && <span id={id + name + 'error'} className="error">{errors[name]}</span>}
          </div>
        )
      })}
      <input type="text" hidden name="website" tabIndex={-1} autoComplete="off" aria-label="Оставьте пустым" />
      <div>
        <label className="consent">
          <input type="checkbox" name="consent" required checked={consent} disabled={pending}
            aria-invalid={!!errors.consent} onChange={event => setConsent(event.target.checked)} />
          Согласен на обработку персональных данных для ответа на мой вопрос
        </label>
        {errors.consent && <span role="alert" className="error">{errors.consent}</span>}
      </div>
      <details>
        <summary>Как используются данные</summary>
        <p>Черновик хранится в этом браузере до очистки или успешной отправки. Имя, телефон, почту и текст получит владелец учебной формы в Formcarry. Для проверки используйте вымышленные данные.</p>
      </details>
      {status === 'error' && <p role="alert" className="error">Не удалось отправить сообщение. Проверьте соединение и попробуйте ещё раз.</p>}
      <button type="submit" className="button" disabled={pending}>
        {pending && <span className="spinner" />}
        {pending ? 'Отправляем…' : status === 'error' ? 'Повторить отправку' : 'Отправить сообщение'}
      </button>
      {Object.values(fields).some(Boolean) && <button type="button" className="clear-form" disabled={pending}
        onClick={() => { setChecked(false); reset() }}>Очистить черновик</button>}
    </form>
  )
}
