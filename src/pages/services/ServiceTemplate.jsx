import { Link } from 'react-router-dom'
import { Phone, CheckCircle, Truck, Shield, Clock, Users, MapPin } from 'lucide-react'
import SEO from '../../components/common/SEO'

const ServiceTemplate = ({ service }) => {
  if (!service) {
    return <div className="min-h-screen py-16 text-center">Service not found</div>
  }

  const whyChooseItems = [
    {
      icon: <Shield className="w-8 h-8 text-primary-600" />,
      title: 'Safe & Secure',
      desc: 'Insurance covered shifting with professional handling'
    },
    {
      icon: <Clock className="w-8 h-8 text-primary-600" />,
      title: 'On-Time Delivery',
      desc: 'Punctual service guaranteed with timely pickup and delivery'
    },
    {
      icon: <Users className="w-8 h-8 text-primary-600" />,
      title: 'Expert Team',
      desc: 'Trained professionals with years of experience'
    },
    {
      icon: <Truck className="w-8 h-8 text-primary-600" />,
      title: 'Affordable Pricing',
      desc: 'Transparent pricing with no hidden charges'
    }
  ]

  return (
    <div>
      <SEO page={service.slug} />
      
      {/* Hero Section with Image */}
      <section className="relative bg-gradient-hero py-16 md:py-20 overflow-hidden">
        <div 
          className="absolute inset-0 opacity-10 bg-cover bg-center"
          style={{
            backgroundImage: `url('${service.image}')`
          }}
        ></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="animate-fade-up">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-gray-800">
                {service.title}
              </h1>
              <p className="text-lg text-gray-600 mb-6">
                {service.fullDesc}
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/get-quote"
                  className="bg-gradient-primary text-white font-bold px-6 py-3 rounded-full hover:shadow-soft-lg transition-all duration-300 hover:-translate-y-1"
                >
                  Get Free Quote
                </Link>
                <a
                  href="tel:+917366005363"
                  className="glass font-semibold px-6 py-3 rounded-full hover:shadow-soft-lg transition-all duration-300 hover:-translate-y-1 flex items-center gap-2"
                >
                  <Phone size={18} />
                  Call Now
                </a>
              </div>
            </div>
            <div className="hidden md:block animate-fade-up" style={{ animationDelay: '0.3s' }}>
              <div className="glass rounded-2xl p-2 shadow-soft-lg">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="rounded-xl w-full h-64 object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-4">
                Why Choose Our {service.title}?
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                We provide professional {service.title.toLowerCase()} services with complete care and precision.
              </p>
              <ul className="space-y-3">
                {service.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3 glass rounded-xl px-4 py-3">
                    <CheckCircle className="w-5 h-5 text-primary-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            {/* ✅ NEW: Coverage Section - Maharashtra + India */}
            <div className="space-y-6">
              <div className="bg-gradient-card rounded-2xl p-6 shadow-soft-lg border border-white/20">
                <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-primary-600" />
                  📍 Maharashtra Coverage
                </h3>
                <div className="flex flex-wrap gap-2">
                  {service.coverage?.maharashtra?.map((city, index) => (
                    <span key={index} className="badge bg-primary-50 text-primary-700 border border-primary-200">
                      {city}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-gradient-card rounded-2xl p-6 shadow-soft-lg border border-white/20">
                <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <Truck className="w-5 h-5 text-primary-600" />
                  🇮🇳 India Coverage
                </h3>
                <div className="flex flex-wrap gap-2">
                  {service.coverage?.india?.map((city, index) => (
                    <span key={index} className="badge bg-purple-50 text-purple-700 border border-purple-200">
                      {city}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-gradient-soft">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-3">
              Why Mumbai Man Packers?
            </h2>
            <p className="text-gray-600">
              We are the most trusted packers and movers in Mumbai, Maharashtra & India
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChooseItems.map((item, index) => (
              <div key={index} className="glass rounded-2xl p-6 text-center hover:shadow-soft-lg transition-all duration-300 hover:-translate-y-1">
                <div className="w-16 h-16 bg-primary-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  {item.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-800">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-primary text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready for {service.title}?
          </h2>
          <p className="text-primary-100 mb-8 text-lg">
            Get a free quote in minutes. We serve across Maharashtra & India.
          </p>
          <Link
            to="/get-quote"
            className="bg-white text-primary-700 font-bold px-8 py-3 rounded-full hover:shadow-soft-lg transition-all duration-300 hover:-translate-y-1"
          >
            Get Free Quote Now
          </Link>
        </div>
      </section>
    </div>
  )
}

export default ServiceTemplate