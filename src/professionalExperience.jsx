import Footer from './components/common/footer'
import Header from './components/common/header'
import MyExperience from './components/experience/myExperience'
import './styles/commonStyle.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/workExperienceStyle.css'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Header></Header>
    <MyExperience></MyExperience>
    <Footer></Footer>
  </StrictMode>,
)
