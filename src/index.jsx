import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import AboutMe from './components/home/aboutMe'
import Footer from './components/common/footer'
import Header from './components/common/header'
import Hero from './components/home/hero'
import './styles/commonStyle.css'
import './styles/indexStyle.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Header></Header>
    <main>
      <Hero></Hero>
      <AboutMe></AboutMe>
    </main>

    <Footer></Footer>
  </StrictMode>,
)
