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
    <div className="min-h-screen bg-white text-gray-900 font-sans">
      <Navbar />
      <Hero />
      <Challenge />
      <Solution />
      <Implementation />
      <Impact />
      <Team />
      <Footer />
    </div>
  )
}
