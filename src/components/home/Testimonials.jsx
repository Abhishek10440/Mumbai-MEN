import { Star, User } from 'lucide-react'
import { testimonials } from '../../data/testimonials'

const Testimonials = () => {
  // Show only 3 testimonials on home page
  const displayTestimonials = testimonials.slice(0, 3)

  const renderStars = (rating) => {
    return Array(5).fill(0).map((_, i) => (
      <Star
        key={i}
        size={16}
        className={`${i < rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`}
      />
    ))
  }

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-3">
            What Our Customers Say
          </h2>
          <p className="text-gray-600 max-w-xl mx-auto">
            Real reviews from real people who trusted us with their shifting needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {displayTestimonials.map((testimonial) => (
            <div key={testimonial.id} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition border border-gray-100">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <User size={20} className="text-blue-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800">{testimonial.name}</h4>
                  <p className="text-xs text-gray-500">{testimonial.location}</p>
                </div>
              </div>
              <div className="flex gap-0.5 mb-3">
                {renderStars(testimonial.rating)}
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">
                "{testimonial.comment}"
              </p>
              <p className="text-xs text-gray-400 mt-3">
                {new Date(testimonial.date).toLocaleDateString('en-IN', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric'
                })}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials