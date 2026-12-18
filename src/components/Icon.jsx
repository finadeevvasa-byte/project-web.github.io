const paths = {
  ticket: 'M3 5h18v4a3 3 0 0 0 0 6v4H3v-4a3 3 0 0 0 0-6z M15 5v2m0 4v2m0 4v2',
  map: 'm2 5 7-3 6 3 7-3v17l-7 3-6-3-7 3z M9 2v17m6-14v17',
  pin: 'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 0 1 16 0 M15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
  phone: 'M7 3 3 4c-2 1 0 8 5 13s11 6 12 4l1-4-5-3-2 2c-2-1-5-4-6-6l2-2z',
  mail: 'M2 5h20v14H2z M2 5l10 8L22 5',
  clock: 'M22 12A10 10 0 1 1 2 12a10 10 0 1 1 20 0 M12 6v6l4 2',
  down: 'm6 9 6 6 6-6',
  prev: 'm14 6-6 6 6 6',
  next: 'm10 6 6 6-6 6',
  close: 'M5 5l14 14M5 19 19 5',
  menu: 'M2 6h20M2 12h20M2 18h20',
  pause: 'M9 6v12M15 6v12',
  play: 'M7 5v14l11-7z',
  plus: 'M4 12h16m-8-8v16',
  minus: 'M4 12h16',
  check: 'm4 12 5 5L20 6',
  leaf: 'M20 3C18 5 6 2 4 12c-2 9 11 12 15 4 2-4 2-9 1-13z M3 22l12-12',
  coffee: 'M2 8h15v6a6 6 0 0 1-6 6H8a6 6 0 0 1-6-6z M17 9h2a3 3 0 0 1 0 6h-2 M6 2v2m4-2v2m4-2v2',
  tree: 'm12 2 7 9h-3l5 7H3l5-7H5z M12 18v4',
  drop: 'M12 2c-1 2-7 8-7 13a7 7 0 1 0 14 0c0-5-6-11-7-13 M9 14q0 3 3 4',
  cross: 'M8 3h8v5h5v8h-5v5H8v-5H3V8h5z',
  bench: 'M3 14h18v4H3z M5 18v3m14-3v3M5 5h14v6H5z M7 11v3m10-3v3',
  basket: 'M2 10h20l-4 10H6z M6 10l5-7m7 7-5-7 M10 14v2m4-2v2',
  book: 'M2 5q5-2 10 1 5-3 10-1v15q-5-2-10 1-5-3-10-1z M12 6v15',
  sun: 'M17 12a5 5 0 1 0-10 0 5 5 0 1 0 10 0 M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
  camera: 'M2 7h5l2-3h6l2 3h5v13H2z M16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
  grid: 'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z'
}

export function Icon({ name, size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true"
      stroke="currentColor" strokeWidth={name === 'pause' ? 3 : 1.8} strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  )
}

export function Paw({ size = 48 }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 56 56" fill="currentColor">
      <g transform="rotate(-14 28 28)">
        <ellipse cx="11" cy="23" rx="5" ry="7.6" transform="rotate(-25 11 23)" />
        <ellipse cx="22" cy="14" rx="5.2" ry="8" transform="rotate(-9 22 14)" />
        <ellipse cx="35" cy="14" rx="5.2" ry="8" transform="rotate(10 35 14)" />
        <ellipse cx="45" cy="24" rx="5" ry="7.6" transform="rotate(26 45 24)" />
        <path d="M28 24C36 24 38 31 43 36C50 45 41 52 32 48Q28 46 24 48C13 52 6 45 13 36C18 31 20 24 28 24" />
      </g>
    </svg>
  )
}

export function Logo() {
  return (
    <a className="logo" href="#top" aria-label="Зоопарк «Дикий берег», в начало">
      <Paw size={50} />
      <span>Дикий берег<small>Зоопарк</small></span>
    </a>
  )
}
