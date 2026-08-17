import QuoteForm from '../components/forms/QuoteForm'

const GetQuote = () => {
  return (
    <div className="min-h-screen py-12 md:py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-3">
            Get a Free Quote
          </h1>
          <p className="text-gray-600 max-w-lg mx-auto">
            Fill in your details and get a personalized quote within minutes
          </p>
        </div>

        <QuoteForm />
      </div>
    </div>
  )
}

export default GetQuote