import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Catalog from './components/Catalog'
import Genres from './components/Genres'
import Rarities from './components/Rarities'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Catalog />
        <Genres />
        <Rarities />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
