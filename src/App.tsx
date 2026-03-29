import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Challenge from './components/Challenge'
import Solution from './components/Solution'
import Implementation from './components/Implementation'
import Impact from './components/Impact'
import Team from './components/Team'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-surface text-on-surface font-body selection:bg-tertiary selection:text-on-tertiary">
      <Navbar />
      <main className="max-w-[1920px] mx-auto px-6 sm:px-12 py-16">
        <Hero />
        <Challenge />
        <Solution />
        <Implementation />
        <Impact />
        <Team />
      </main>
      <Footer />
    </div>
  )
}
