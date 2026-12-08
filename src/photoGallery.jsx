import Footer from './components/common/footer'
import Header from './components/common/header'
import './styles/commonStyle.css'
import './styles/photoGalleryStyle.css'
import PhotoGallery from './components/photoGallery/photoGalleryCarousel'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Header></Header>
    <PhotoGallery></PhotoGallery>
    <Footer></Footer>
  </StrictMode>,
)
