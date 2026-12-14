import { useEffect, useSyncExternalStore } from 'react'
import Garden from './garden/Garden'
import Portfolio from './Portfolio'
import { easeWheel } from './wheel'

const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
const mode = new URLSearchParams(location.search).get('view')

function subscribe(change: () => void) {
  motion.addEventListener('change', change)
  return () => motion.removeEventListener('change', change)
}

export default function App() {
  const reduced = useSyncExternalStore(subscribe, () => motion.matches)
  const plain = mode === 'plain' || (mode !== 'garden' && reduced)
  useEffect(() => {
    if (!plain && !reduced && window.matchMedia('(pointer: fine)').matches) return easeWheel()
  }, [plain, reduced])
  return <Portfolio garden={plain ? null : <Garden key={String(reduced)} reduced={reduced} />} />
}
