import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand with Logo */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img 
                src="/image/logo.jpeg" 
                alt="Mumbai Man Packers & Movers" 
                className="h-10 w-auto object-contain"
                onError={(e) => {
                  e.target.style.display = 'none'
                }}
              />
              <div>
                <h3 className="text-xl font-bold text-white">Mumbai Man</h3>
                <p className="text-xs text-gray-400 tracking-wider uppercase">Packers & Movers</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Trusted Packers and Movers in Kandivali, Mumbai. Safe, affordable and professional shifting services.
            </p>
            <div className="mt-4 flex items-center gap-2">
              <span className="inline-block px-2 py-1 bg-blue-600/20 text-blue-400 text-xs rounded">
                SAFE · FAST · RELIABLE
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><Link to="/" className="hover:text-white">Home</Link></li>
              <li><Link to="/about" className="hover:text-white">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
              <li><Link to="/get-quote" className="hover:text-white">Get Quote</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4">Our Services</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><Link to="/services/local-shifting" className="hover:text-white">Local Shifting</Link></li>
              <li><Link to="/services/office-relocation" className="hover:text-white">Office Relocation</Link></li>
              <li><Link to="/services/car-bike-transport" className="hover:text-white">Car/Bike Transport</Link></li>
              <li><Link to="/services/intercity-shifting" className="hover:text-white">Intercity Shifting</Link></li>
              <li><Link to="/services/storage-warehousing" className="hover:text-white">Storage & Warehousing</Link></li>
              <li><Link to="/services/transportation" className="hover:text-white">Transportation</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li className="flex items-start gap-2">
                <MapPin size={16} className="mt-1 flex-shrink-0" />
                <span>Lokhandwala, Kandivali East, Mumbai - 400101</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} />
                <a href="tel:+917366005363" className="hover:text-white font-medium">
                  +91 73660 05363
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} />
                <a href="mailto:Info.mumbaiman@gmail.com" className="hover:text-white">Info.mumbaiman@gmail.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-10 pt-6 text-center">
          <div className="flex flex-col sm:flex-row justify-center items-center gap-2 text-gray-500 text-sm">
            <span>© {new Date().getFullYear()} Mumbai Man Packers & Movers.</span>
            <span className="hidden sm:inline">|</span>
            <span className="text-xs tracking-wider">PACKING · MOVING · RELOCATING</span>
            <span className="hidden sm:inline">|</span>
            <span className="text-xs text-blue-400">SAFE · FAST · RELIABLE</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer