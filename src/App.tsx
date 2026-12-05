import Header from '@/sections/Header'
import Hero from '@/sections/Hero'
import Services from '@/sections/Services'
import About from '@/sections/About'
import Strengths from '@/sections/Strengths'
import Footer from '@/sections/Footer'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <About />
        <Strengths />
      </main>
      <Footer />
    </>
  )
}
