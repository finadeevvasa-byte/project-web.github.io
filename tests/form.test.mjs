import test from 'node:test'
import assert from 'node:assert/strict'
import { emptyForm, readDraft, saveDraft, validate } from '../src/form.js'
import { useZoo } from '../src/store.js'

const values = {
  name: 'Олег',
  phone: '+7 (000) 123-45-67',
  email: 'test@example.com',
  message: 'Во сколько кормят жирафа?'
}

test('Все поля и согласие обязательны', () => {
  assert.equal(Object.keys(validate(emptyForm, false)).length, 5)
  assert.deepEqual(validate(values, true), {})
  assert.ok(validate(values, false).consent)
})

test('Отсекаются неверные контакты и пустые строки', () => {
  const errors = validate({ name: '  ', email: 'q@', phone: '12345', message: ' ' }, true)
  assert.deepEqual(Object.keys(errors), ['name', 'phone', 'email', 'message'])
})

test('Черновик восстанавливается, испорченная запись не ломает форму', () => {
  const map = new Map()
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    value: {
      getItem: key => map.get(key),
      setItem: (key, value) => map.set(key, value),
      removeItem: key => map.delete(key)
    }
  })
  saveDraft(values)
  assert.deepEqual(readDraft(), values)
  map.set('zoo-draft', '???')
  assert.deepEqual(readDraft(), emptyForm)
  saveDraft(emptyForm)
  assert.equal(map.size, 0)
  delete globalThis.localStorage
})

test('Во время отправки повторный запрос не запускается', async context => {
  let finish
  const request = context.mock.method(globalThis, 'fetch', () => new Promise(resolve => { finish = resolve }))
  useZoo.setState({ fields: values, consent: true })
  const first = useZoo.getState().submit('Кормление')
  await useZoo.getState().submit('Кормление')
  assert.equal(useZoo.getState().status, 'sending')
  assert.equal(request.mock.calls.length, 1)
  const [url, options] = request.mock.calls[0].arguments
  assert.equal(url, 'https://formcarry.com/s/FJ_8HEpSg3U')
  assert.equal(options.method, 'POST')
  assert.equal(JSON.parse(options.body).email, values.email)
  finish(Response.json({ code: 200 }))
  await first
  assert.equal(useZoo.getState().status, 'success')
  assert.deepEqual(useZoo.getState().fields, emptyForm)
  assert.equal(useZoo.getState().consent, false)
})

test('Сбой сети, отказ сервиса и повторная отправка', async context => {
  const mock = context.mock.method(globalThis, 'fetch', async () => { throw new Error('Offline') })
  useZoo.setState({ fields: values, consent: true })
  const { submit } = useZoo.getState()
  await submit('Проверка')
  assert.equal(useZoo.getState().status, 'error')
  assert.deepEqual(useZoo.getState().fields, values)
  mock.mock.mockImplementation(async () => Response.json({ code: 422 }, { status: 422 }))
  await submit('Проверка')
  assert.equal(useZoo.getState().status, 'error')
  mock.mock.mockImplementation(async () => Response.json({ code: 422 }))
  await submit('Проверка')
  assert.equal(useZoo.getState().status, 'error')
  mock.mock.mockImplementation(async () => Response.json({ status: 'success' }))
  await submit('Проверка')
  assert.equal(useZoo.getState().status, 'success')
})
