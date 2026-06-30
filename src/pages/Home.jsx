import Navbar from "../components/Navbar"
import Hero from "../components/Hero"
import Work from "../components/Work"
import Skills from "../components/Skills"
import About from "../components/About"
import Contact from "../components/Contact"
import Footer from "../components/Footer"
import ScrollToTop from "../components/ScrollToTop"

const Home = () => {
  return (
    <>
          <div className="min-h-screen bg-white text-zinc-950 dark:bg-[#111827] dark:text-gray-100 transition-colors duration-300">
              <Navbar />
              <ScrollToTop />
              <Hero />
              <Work />
              <Skills />
              <About />
              <Contact />
              <Footer />

          </div>
    
    
    </>
  )
}

export default Home