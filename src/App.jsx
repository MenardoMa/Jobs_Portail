import Cta from "./components/Cta"
import Featured from "./components/Featured"
import Footer from "./components/Footer"
import Header from "./components/Header"
import Hero from "./components/Hero"
import Most from "./components/Most"
import Plateform from "./components/Plateform"
import Testimonials from "./components/Testimonials"

function App() {

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Plateform />
        <Featured />
        <Testimonials />
        <Most />
        <Cta />
        <Footer />
      </main>
    </>
  )
}

export default App
