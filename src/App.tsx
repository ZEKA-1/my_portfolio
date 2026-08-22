import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'

import Hero from './sections/hero/hero'
import About from './sections/about/About'
import Skills from './sections/skills/skills'
import Projects from './sections/Projects/Projects'
import Education from './sections/education/education'
import Experience from './sections/experience/experience'
import Certifications from './sections/certifications/certifications'
import Contact from './sections/contact/contact'

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Experience />
        <Certifications />
        <Contact />
      </main>

      <Footer />
    </>
  )
}

export default App