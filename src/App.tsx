import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Stats } from './components/Stats'
import { ProjectRoadmap } from './components/ProjectRoadmap'
import { Directions } from './components/Directions'
import { Projects } from './components/Projects'
import { ProductionCapabilities } from './components/ProductionCapabilities'
import { NewsCarousel } from './components/NewsCarousel'
import { Partners } from './components/Partners'
import { Contacts } from './components/Contacts'
import { Footer } from './components/Footer'
import { ScrollToTop } from './components/ScrollToTop'

function App() {
  return (
    <div className="flex flex-col min-h-screen bg-surface font-sans text-text">
      <Header />
      <main className="flex-grow">
        <Hero />
        <About />
        <Stats />
        <ProjectRoadmap />
        <Directions />
        <Projects />
        <ProductionCapabilities />
        <NewsCarousel />
        <Partners />
        <Contacts />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  )
}

export default App
