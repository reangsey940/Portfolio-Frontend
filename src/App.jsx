import { useState } from 'react'
import './App.css'
import Navbar from './Navbar'
import Home from './Home'
import About from './About'
import Skill from './Skill'
import Project from './Project'
import Contact from './Contact'
import HeroSection from './HeroSection'
import SkillNew from './SkillNew'
import Footer from './Footer'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar></Navbar>
      {/* <HeroSection></HeroSection> */}
      <Home></Home>
      <About></About>
      {/* <Skill></Skill> */}
      <SkillNew></SkillNew>
      <Project></Project>
      <Contact></Contact>
      <Footer></Footer>
    </>
  )
}

export default App
