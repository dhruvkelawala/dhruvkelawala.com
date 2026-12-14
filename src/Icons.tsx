/** @jsxRuntime automatic */
const icons = {
  arrow: 'M4 10h12m-5-5 5 5-5 5',
  back: 'M10 17V3M4 9l6-6 6 6',
  down: 'M10 3v14M4 11l6 6 6-6',
  link: 'M4 16 16 4M5 4h11v11',
  list: 'M7 5h10M7 10h10M7 15h10M3 5h.1M3 10h.1M3 15h.1',
  close: 'm4 4 12 12M16 4 4 16',
  book: 'M10 5C8 3 4 3 2 4v12c3-1 6-1 8 1 2-2 5-2 8-1V4c-2-1-6-1-8 1v12',
  mute: 'M2 8h3l5-5v14l-5-5H2zM14 8l4 4m0-4-4 4',
  sound: 'M2 8h3l5-5v14l-5-5H2zM13.5 7q3 3 0 6M16 4q5 6 0 12',
  pause: 'M7 4v12m6 0V4',
  play: 'M5 3v14l11-7z',
  check: 'M3 10l5 5 9-10',
  reset: 'M3 3v5h5M3 8a7 7 0 1 1 .5 5',
}

export default function Icon({ name }: { name: keyof typeof icons }) {
  return <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={icons[name]} /></svg>
}
