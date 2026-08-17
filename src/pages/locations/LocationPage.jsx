import { Link } from 'react-router-dom'
import { Truck, Shield, Clock, MapPin, Phone, CheckCircle } from 'lucide-react'

const LocationPage = ({ location }) => {
  if (!location) {
    return (
      <div className="min-h-screen py-16 text-center">
        <h1 className="text-2xl font-bold">Location not found</h1>
      </div>
    )
  }

  const services = [
    {
      title: 'Local Shifting',
      desc: `Affordable and reliable local shifting in ${location.fullName}`,
      link: '/services/local-shifting',
      icon: <Truck className="w-6 h-6 text-blue-600" />
    },
    {
      title: 'Office Relocation',
      desc: `Professional office and commercial shifting in ${location.fullName}`,
      link: '/services/office-relocation',
      icon: <MapPin className="w-6 h-6 text-blue-600" />
    },
    {
      title: 'Car & Bike Transport',
      desc: `Safe vehicle transport services in ${location.fullName}`,
      link: '/services/car-bike-transport',
      icon: <Shield className="w-6 h-6 text-blue-600" />
    },
    {
      title: 'Intercity Shifting',
      desc: `Reliable intercity shifting from ${location.fullName}`,
      link: '/services/intercity-shifting',
      icon: <Clock className="w-6 h-6 text-blue-600" />
    }
  ]

  const whyChoose = [
    {
      title: '10+ Years Experience',
      desc: `Trusted packers and movers in ${location.fullName} with decade of experience`
    },
    {
      title: 'Affordable Pricing',
      desc: 'Transparent quotes with no hidden charges. Free survey available'
    },
    {
      title: 'Trained Professional Team',
      desc: 'Expert movers trained in safe packing and handling of your valuables'
    },
    {
      title: 'Insurance Covered',
      desc: 'Your goods are insured during transit for complete peace of mind'
    },
    {
      title: 'On-Time Delivery',
      desc: 'We value your time and ensure punctual pickup and delivery'
    },
    {
      title: '24/7 Customer Support',
      desc: 'Our team is always available to assist you with your shifting needs'
    }
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-700 to-blue-900 text-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              Packers and Movers in {location.fullName}
            </h1>
            <p className="text-lg md:text-xl text-blue-100 mb-6 max-w-3xl mx-auto">
              Safe, Affordable & Professional Shifting Services in {location.fullName}
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/get-quote"
                className="bg-yellow-400 hover:bg-yellow-300 text-blue-900 font-bold px-6 py-3 rounded-lg transition"
              >
                Get Free Quote
              </Link>
              <a
                href="tel:+917366005363"
                className="bg-white/10 hover:bg-white/20 border border-white text-white font-semibold px-6 py-3 rounded-lg transition flex items-center gap-2"
              >
                <Phone size={18} />
                Call Now
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Location Overview */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="font-semibold text-gray-800 mb-2">📍 Areas We Cover</h3>
              <ul className="space-y-1 text-gray-600 text-sm">
                {location.areas.map((area, index) => (
                  <li key={index} className="flex items-center gap-2">
                    <CheckCircle size={14} className="text-blue-600" />
                    {area}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="font-semibold text-gray-800 mb-2">🏛️ Nearby Landmarks</h3>
              <ul className="space-y-1 text-gray-600 text-sm">
                {location.landmarks.map((landmark, index) => (
                  <li key={index} className="flex items-center gap-2">
                    <MapPin size={14} className="text-blue-600" />
                    {landmark}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="font-semibold text-gray-800 mb-2">📊 Quick Facts</h3>
              <ul className="space-y-1 text-gray-600 text-sm">
                <li>📍 Location: {location.fullName}</li>
                <li>👥 Population: {location.population}</li>
                <li>📮 Pincode: {location.pincode}</li>
                <li>🚆 Connectivity: Western Railway, Metro</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-3">
              Our Shifting Services in {location.fullName}
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Complete packing and moving solutions tailored for residents and businesses in {location.fullName}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <Link
                key={index}
                to={service.link}
                className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition border border-gray-100 hover:border-blue-200 group"
              >
                <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-100 transition">
                  {service.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-sm">{service.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-3">
              Why Choose {location.name} Packers?
            </h2>
            <p className="text-gray-600">
              We are the most trusted packers and movers in {location.fullName}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChoose.map((item, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-700 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Shift in {location.fullName}?
          </h2>
          <p className="text-blue-100 mb-8 text-lg">
            Get a free quote in minutes. Our team is ready to help you move.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/get-quote"
              className="bg-yellow-400 hover:bg-yellow-300 text-blue-900 font-bold px-8 py-3 rounded-lg transition"
            >
              Get Free Quote
            </Link>
            <a
              href="tel:+917366005363"
              className="bg-white/10 hover:bg-white/20 border border-white text-white font-semibold px-8 py-3 rounded-lg transition flex items-center gap-2"
            >
              <Phone size={18} />
              Call Now
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

export default LocationPage
