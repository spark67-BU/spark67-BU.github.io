import Footer from './components/common/footer'
import Header from './components/common/header'
import './styles/commonStyle.css'
import './styles/myHobbiesStyle.css'
import Hobbies from './components/hobbies/hobbies'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <Header></Header>
        <Hobbies></Hobbies>
        <Footer></Footer>
    </StrictMode>,

)