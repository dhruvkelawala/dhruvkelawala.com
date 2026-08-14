import Contact from './components/Contact'
import Footer from './components/Footer'
import Masthead from './components/Masthead'
import Rail from './components/Rail'
import ReleaseEntry from './components/Release'
import { releases } from './content/site'

export default function App() {
  return (
    <div className="mx-auto grid max-w-[1060px] grid-cols-1 gap-9 px-6 py-14 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-14">
      <Rail />
      <main>
        <Masthead />
        <h2 className="m-0 font-display text-sm font-semibold text-dim">Releases</h2>
        {releases.map((release) => (
          <ReleaseEntry key={release.ver} release={release} />
        ))}
        <Contact />
        <Footer />
      </main>
    </div>
  )
}
