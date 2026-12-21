import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Projects from './components/Projects.jsx'
import AutomationLab from './components/AutomationLab.jsx'
import Games from './components/Games.jsx'
import HowIWork from './components/HowIWork.jsx'
import Stack from './components/Stack.jsx'
import About from './components/About.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <Projects />
        <AutomationLab />
        <Games />
        <HowIWork />
        <Stack />
        <About />
      </main>
      <Footer />
    </>
  )
}
