import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, ChevronDown, Phone } from 'lucide-react'

const Header = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [isServicesOpen, setIsServicesOpen] = useState(false)

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ]

  const services = [
    { name: 'Local Shifting', path: '/services/local-shifting' },
    { name: 'Office Relocation', path: '/services/office-relocation' },
    { name: 'Car & Bike Transport', path: '/services/car-bike-transport' },
    { name: 'Intercity Shifting', path: '/services/intercity-shifting' },
    { name: 'Storage & Warehousing', path: '/services/storage-warehousing' },
    { name: 'Transportation', path: '/services/transportation' },
  ]

  return (
    <header className="bg-white shadow-md sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 flex-shrink-0">
            <img 
              src="/image/logo.jpeg" 
              alt="Mumbai Man Packers & Movers" 
              className="h-12 w-auto object-contain"
              onError={(e) => {
                e.target.style.display = 'none'
              }}
            />
            <div className="flex flex-col">
              <span className="text-xl font-bold text-blue-700 leading-tight">
                Mumbai Man
              </span>
              <span className="text-[10px] text-gray-500 tracking-wider uppercase">
                Packers & Movers
              </span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `font-medium transition-colors ${
                    isActive ? 'text-blue-700' : 'text-gray-700 hover:text-blue-600'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}

            {/* Services Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setIsServicesOpen(true)}
              onMouseLeave={() => setIsServicesOpen(false)}
            >
              <button
                className={`font-medium transition-colors flex items-center gap-1 ${
                  window.location.pathname.includes('/services') 
                    ? 'text-blue-700' 
                    : 'text-gray-700 hover:text-blue-600'
                }`}
              >
                Services
                <ChevronDown 
                  size={16} 
                  className={`transition-transform duration-200 ${isServicesOpen ? 'rotate-180' : ''}`}
                />
              </button>

              {isServicesOpen && (
                <div className="absolute top-full left-0 mt-1 w-56 bg-white rounded-lg shadow-lg border border-gray-100 py-2 animate-fadeIn">
                  {services.map((service) => (
                    <Link
                      key={service.path}
                      to={service.path}
                      className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition-colors"
                    >
                      {service.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* ✅ Phone Number - Directly Visible */}
            <a
              href="tel:+917366005363"
              className="flex items-center gap-2 text-gray-700 hover:text-primary-600 transition font-medium"
            >
              <Phone size={16} className="text-primary-600" />
              <span className="text-sm font-semibold">+91 73660 05363</span>
            </a>

            <Link
              to="/get-quote"
              className="bg-gradient-primary text-white px-5 py-2 rounded-full font-medium hover:shadow-soft-lg transition-all duration-300 hover:-translate-y-0.5"
            >
              Get Free Quote
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-4 border-t">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className="block py-3 text-gray-700 font-medium"
              >
                {link.name}
              </NavLink>
            ))}
            
            <div className="py-2">
              <p className="text-gray-700 font-medium mb-2">Services</p>
              {services.map((service) => (
                <Link
                  key={service.path}
                  to={service.path}
                  onClick={() => setIsOpen(false)}
                  className="block py-2 pl-4 text-gray-600 text-sm hover:text-blue-600"
                >
                  {service.name}
                </Link>
              ))}
            </div>

            {/* ✅ Mobile Phone Number */}
            <a
              href="tel:+917366005363"
              className="flex items-center gap-3 py-3 text-gray-700 font-medium"
            >
              <Phone size={18} className="text-primary-600" />
              <span>+91 73660 05363</span>
            </a>

            <Link
              to="/get-quote"
              onClick={() => setIsOpen(false)}
              className="block mt-3 bg-gradient-primary text-white text-center py-3 rounded-full font-medium"
            >
              Get Free Quote
            </Link>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header