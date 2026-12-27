import Navbar from './components/Navbar'
import NeuralBg from './components/NeuralBg'
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Experience from './sections/Experience'
import Contact from './sections/Contact'
import Footer from './sections/Footer'

export default function App() {
  return (
    <>
      <NeuralBg />
      {/* Slowly floating glow orbs */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-32 top-10 h-96 w-96 animate-float rounded-full bg-blue-600/20 blur-3xl" />
        <div className="absolute -right-24 top-1/2 h-96 w-96 animate-float rounded-full bg-cyan-400/15 blur-3xl [animation-delay:-4s]" />
      </div>
      <Navbar />
      <main>
        <Hero /><About /><Skills /><Projects /><Experience /><Contact />
      </main>
      <Footer />
    </>
  )
}
