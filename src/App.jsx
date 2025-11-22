import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import About from "./components/About"
import Services from "./components/Services"
import Projects from "./components/Projects"
import Contact from "./components/Contact"
import Footer from "./components/Footer"
import SkillsSection from "./components/SkillsSection";
import ExperienceSection from "./components/ExperienceSection";
import CertificationsSection from "./components/CertificationsSection";
import EducationSection from "./components/EducationSection";

export default function App(){
  return (
    <>
      <Navbar/>
      <main>
        <Hero/>
        <About/>
        <Services/>
          
             <EducationSection />
              <SkillsSection />
      <ExperienceSection />
      <CertificationsSection />
        <Projects/>
       
        <Contact/>
      </main>
      <Footer/>
    </>
  )
}
