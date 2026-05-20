import Navbar from './components/Navbar.jsx'
import ScrollProgress from './components/ScrollProgress.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'

export default function App() {
  return (
    <div className="min-h-screen overflow-hidden bg-[#070707] text-white">
      <ScrollProgress />
      <Navbar />
      <Home />
      <Footer />
    </div>
  )
}
