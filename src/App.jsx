import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/common/Header'
import Footer from './components/common/Footer'
import WhatsAppButton from './components/common/WhatsAppButton'
import ScrollToTop from './components/common/ScrollToTop'
import Schema from './components/common/Schema'

// Pages
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import GetQuote from './pages/GetQuote'

// Services Pages
import LocalShifting from './pages/services/LocalShifting'
import OfficeRelocation from './pages/services/OfficeRelocation'
import CarBikeTransport from './pages/services/CarBikeTransport'
import IntercityShifting from './pages/services/IntercityShifting'
import StorageWarehousing from './pages/services/StorageWarehousing'
import Transportation from './pages/services/Transportation'

// Location Pages
import Kandivali from './pages/locations/Kandivali'
import KandivaliEast from './pages/locations/KandivaliEast'
import KandivaliWest from './pages/locations/KandivaliWest'
import Borivali from './pages/locations/Borivali'
import Malad from './pages/locations/Malad'

function App() {
  return (
    <Router>
      <Schema type="LocalBusiness" />
      <ScrollToTop />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/get-quote" element={<GetQuote />} />

          {/* Services */}
          <Route path="/services/local-shifting" element={<LocalShifting />} />
          <Route path="/services/office-relocation" element={<OfficeRelocation />} />
          <Route path="/services/car-bike-transport" element={<CarBikeTransport />} />
          <Route path="/services/intercity-shifting" element={<IntercityShifting />} />
          <Route path="/services/storage-warehousing" element={<StorageWarehousing />} />
          <Route path="/services/transportation" element={<Transportation />} />

          {/* Locations */}
          <Route path="/packers-and-movers-kandivali" element={<Kandivali />} />
          <Route path="/packers-and-movers-kandivali-east" element={<KandivaliEast />} />
          <Route path="/packers-and-movers-kandivali-west" element={<KandivaliWest />} />
          <Route path="/packers-and-movers-borivali" element={<Borivali />} />
          <Route path="/packers-and-movers-malad" element={<Malad />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppButton />
    </Router>
  )
}

export default App