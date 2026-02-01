import Categories from './components/Categories'
import FeaturedMenu from './components/FeaturedMenu'
import Footer from './components/Footer'
import GetStarted from './components/GetStarted'
import HeroSection from './components/HeroSection'
import Navbar from './components/Navbar'

export default function App() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <FeaturedMenu />
      <Categories />
      <GetStarted />
      <Footer />
      
    </>
  )
}