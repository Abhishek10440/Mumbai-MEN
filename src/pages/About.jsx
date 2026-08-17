import { Shield, Users, Award, Truck, Clock, Star } from 'lucide-react'

const About = () => {
  const stats = [
    { number: '10+', label: 'Years Experience', icon: <Award className="w-8 h-8 text-blue-600" /> },
    { number: '500+', label: 'Happy Customers', icon: <Users className="w-8 h-8 text-blue-600" /> },
    { number: '1000+', label: 'Shifts Completed', icon: <Truck className="w-8 h-8 text-blue-600" /> },
    { number: '4.9/5', label: 'Average Rating', icon: <Star className="w-8 h-8 text-blue-600" /> }
  ]

  const values = [
    {
      title: 'Customer First',
      desc: 'We prioritize customer satisfaction above everything else. Your peace of mind is our success.',
      icon: <Users className="w-6 h-6 text-blue-600" />
    },
    {
      title: 'Safety & Security',
      desc: 'Your belongings are handled with utmost care. We use professional packing materials and techniques.',
      icon: <Shield className="w-6 h-6 text-blue-600" />
    },
    {
      title: 'On-Time Delivery',
      desc: 'We understand the value of time. Our team ensures timely pickup and delivery every time.',
      icon: <Clock className="w-6 h-6 text-blue-600" />
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-700 to-blue-900 text-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            About Mumbai Man Packers
          </h1>
          <p className="text-lg md:text-xl text-blue-100 max-w-3xl mx-auto">
            Your trusted partner for safe, affordable, and professional shifting services in Mumbai
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-4">Our Story</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Mumbai Man Packers started with a simple mission — to make shifting stress-free and affordable for everyone in Mumbai. 
                With over 10 years of experience, we have become one of the most trusted packers and movers in Kandivali and surrounding areas.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Our team of trained professionals understands the emotional and physical challenges of moving. 
                That's why we treat every shift with care, treating your belongings as if they were our own.
              </p>
            </div>
            <div className="bg-blue-50 p-8 rounded-xl">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Why We're Different</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <Shield className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
                  <div>
                    <span className="font-semibold">Insurance Covered</span>
                    <p className="text-gray-600 text-sm">Complete insurance coverage for your belongings</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Truck className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
                  <div>
                    <span className="font-semibold">Professional Team</span>
                    <p className="text-gray-600 text-sm">Trained and experienced moving professionals</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
                  <div>
                    <span className="font-semibold">Punctual Service</span>
                    <p className="text-gray-600 text-sm">We never compromise on delivery timelines</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-sm text-center">
                <div className="flex justify-center mb-2">{stat.icon}</div>
                <div className="text-3xl font-bold text-blue-700">{stat.number}</div>
                <div className="text-gray-600 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-3">Our Core Values</h2>
            <p className="text-gray-600">The principles that guide everything we do</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center p-6">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                <p className="text-gray-600 text-sm">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-700 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Experience the Difference?</h2>
          <p className="text-blue-100 mb-8 text-lg">
            Get a free quote today and see why we're the most trusted packers in Mumbai
          </p>
          <a
            href="/get-quote"
            className="bg-yellow-400 hover:bg-yellow-300 text-blue-900 font-bold px-8 py-3 rounded-lg transition"
          >
            Get Free Quote
          </a>
        </div>
      </section>
    </div>
  )
}

export default About