import Navbar from "./components/Navbar";
import Home from "./sections/Home";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Education from "./sections/Education";
import CertificationsandAchievements from "./sections/CertificationsandAchievements";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";

import CustomCursor from "./components/CustomCursor";





export default function App(){
  return(
  <div className="relative gradient text-white">

  
  <CustomCursor/>

  <Navbar/>       
  <Home/>
  <About/>
  <Skills/>
  <Projects/>
  <Education/>
  <CertificationsandAchievements/>
  <Contact/>
  <Footer/>



  </div>
  )
}
