import { Phone, Mail, MapPin, Clock, MessageCircle } from 'lucide-react'

const Contact = () => {
  const contactInfo = [
    {
      icon: <Phone className="w-6 h-6 text-blue-600" />,
      title: 'Phone',
      details: [
        { label: 'Mobile', value: '+91 73660 05363', href: 'tel:+917366005363' },
        { label: 'WhatsApp', value: '+91 73660 05363', href: 'https://wa.me/917366005363' }
      ]
    },
    {
      icon: <Mail className="w-6 h-6 text-blue-600" />,
      title: 'Email',
      details: [
        { label: 'General', value: 'Info.mumbaiman@gmail.com', href: 'mailto:Info.mumbaiman@gmail.com' },
        { label: 'Support', value: 'Info.mumbaiman@gmail.com', href: 'mailto:Info.mumbaiman@gmail.com' }
      ]
    },
    {
      icon: <MapPin className="w-6 h-6 text-blue-600" />,
      title: 'Address',
      details: [
        { label: 'Office', value: 'Kandivali West, Mumbai - 400102' }
      ]
    },
    {
      icon: <Clock className="w-6 h-6 text-blue-600" />,
      title: 'Working Hours',
      details: [
        { label: 'Mon - Sat', value: '8:00 AM - 8:00 PM' },
        { label: 'Sunday', value: '10:00 AM - 4:00 PM' }
      ]
    }
  ]

  return (
    <div className="min-h-screen py-12 md:py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-3">
            Contact Us
          </h1>
          <p className="text-gray-600 max-w-lg mx-auto">
            Get in touch with us for any queries or shifting requirements
          </p>
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {contactInfo.map((item, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition">
              <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center mb-4">
                {item.icon}
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">{item.title}</h3>
              {item.details.map((detail, idx) => (
                <div key={idx} className="mb-2 last:mb-0">
                  {detail.href ? (
                    <a
                      href={detail.href}
                      target={detail.href.startsWith('http') ? '_blank' : '_self'}
                      rel="noopener noreferrer"
                      className="text-gray-600 hover:text-blue-600 transition text-sm block"
                    >
                      <span className="text-gray-400 text-xs">{detail.label}:</span>{' '}
                      {detail.value}
                    </a>
                  ) : (
                    <p className="text-gray-600 text-sm">
                      <span className="text-gray-400 text-xs">{detail.label}:</span>{' '}
                      {detail.value}
                    </p>
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Map Section */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="p-6 border-b">
            <h2 className="text-xl font-bold text-gray-800">Find Us Here</h2>
          </div>
          <div className="aspect-video w-full">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3767.234567890123!2d72.8487654321!3d19.123456789!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7b7a6a6a6a6a7%3A0x1234567890abcdef!2sKandivali%20West%2C%20Mumbai!5e0!3m2!1sen!2sin!4v1234567890123"
              className="w-full h-full"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Mumbai Man Packers Location"
            ></iframe>
          </div>
          <div className="p-6 bg-gray-50">
            <div className="flex flex-wrap gap-4 justify-between items-center">
              <div>
                <p className="text-gray-600">
                  <MapPin size={16} className="inline mr-2" />
                  Kandivali West, Mumbai - 400102
                </p>
              </div>
              <div className="flex gap-3">
                <a
                  href="tel:+917366005363"
                  className="bg-blue-700 text-white px-4 py-2 rounded-lg hover:bg-blue-800 transition flex items-center gap-2"
                >
                  <Phone size={18} />
                  Call Now
                </a>
                <a
                  href="https://wa.me/917366005363"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition flex items-center gap-2"
                >
                  <MessageCircle size={18} />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact