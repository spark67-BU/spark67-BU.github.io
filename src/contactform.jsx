import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Footer from './components/common/footer'
import Header from './components/common/header'
import './styles/commonStyle.css'
import './styles/contactForm.css'
import ContactFormComponent from './components/contactForm/contactFormComponent'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Header></Header>
    <ContactFormComponent></ContactFormComponent>
    <Footer></Footer>
  </StrictMode>,
)
