import Hero from "../components/sections/Hero"
import Project from "../components/sections/Project"
import Contact from "../components/sections/Contact"
import TechnicalSkills from "../components/sections/TechnicalSkills"
import AboutMe from "../components/sections/AboutMe"

function Home() {
  return (
    <section className="flex flex-col items-center justify-center">
      <Hero />
      <AboutMe />
      <TechnicalSkills />
      <Project />
      <Contact />
    </section>
  )
}

export default Home