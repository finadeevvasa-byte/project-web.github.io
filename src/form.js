/*jslint browser, indent2, long, single, unordered, variable*/
const emptyForm = {name: '', phone: '', email: '', message: ''};
const storageKey = 'zoo-draft';

function readDraft() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (saved && Object.keys(emptyForm).every((key) => typeof saved[key] === 'string')) {
      return saved;
    }
  } catch {
    // В приватном режиме хранилище может быть недоступно.
  }
  return emptyForm;
}

function saveDraft(values) {
  try {
    if (Object.values(values).some(Boolean)) {
      localStorage.setItem(storageKey, JSON.stringify(values));
    } else {
      localStorage.removeItem(storageKey);
    }
  } catch {
    // Поля остаются в памяти до перезагрузки.
  }
}

function validate(values, consent) {
  const errors = {};
  const name = values.name.trim();
  const phone = values.phone.trim();
  const digits = phone.replace(/\D/g, '');
  if (name.length < 2 || name.toLowerCase() === name.toUpperCase()) {
    errors.name = 'Укажите ваше имя';
  }
  if (!(/^\+?[\d (\-)]+$/).test(phone) || digits.length < 10 || digits.length > 15) {
    errors.phone = 'Укажите номер из 10–15 цифр';
  }
  if (!(/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/).test(values.email.trim())) {
    errors.email = 'Проверьте адрес почты';
  }
  if (values.message.trim().length < 3) {
    errors.message = 'Напишите ваш вопрос';
  }
  if (!consent) {
    errors.consent = 'Подтвердите согласие';
  }
  return errors;
}

async function checkResponse(response) {
  if (!response.ok) {
    throw new Error('Ошибка сети');
  }
  const result = await response.json();
  if (Number(result.code) !== 200 && result.status !== 'success') {
    throw new Error('Ошибка отправки');
  }
}

async function sendForm(values, subject) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);
  try {
    const response = await fetch('https://formcarry.com/s/FJ_8HEpSg3U', {
      method: 'POST',
      signal: controller.signal,
      headers: {'Content-Type': 'application/json', Accept: 'application/json'},
      body: JSON.stringify({...values, subject, consent: true})
    });
    await checkResponse(response);
  } finally {
    clearTimeout(timeout);
  }
}

export {emptyForm, readDraft, saveDraft, sendForm, validate};
