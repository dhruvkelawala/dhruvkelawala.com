import { thesis } from '../content/site'
import Prose from './Prose'

export default function Masthead() {
  return (
    <header className="mb-16">
      <h1 className="font-display text-[clamp(44px,6vw,76px)] leading-none font-bold tracking-[-0.02em] text-paper">
        Dhruv Kelawala
      </h1>
      <p className="mt-5 max-w-[46ch] font-serif text-[19px] leading-[1.6] font-medium text-mist">
        <Prose text={thesis} accent />
      </p>
    </header>
  )
}
