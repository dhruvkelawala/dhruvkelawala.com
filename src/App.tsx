import Cursor from './components/Cursor'
import Hero from './components/Hero'
import Terminal from './components/Terminal'
import Work from './components/Work'
import Constellation from './components/Constellation'
import Stats from './components/Stats'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Nav from './components/Nav'

function App() {
  return (
    <div className="min-h-screen">
      <Cursor />
      <Nav />
      <main>
        <Hero />
        <Terminal />
        <Work />
        <Constellation />
        <Stats />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
