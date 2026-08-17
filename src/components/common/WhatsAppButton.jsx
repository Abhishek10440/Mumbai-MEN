import { MessageCircle } from 'lucide-react'

const WhatsAppButton = () => {
  const phoneNumber = '7366005363' // ← apna number daalo (without +)
  const message = 'Hi, I need a shifting quote'

  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle size={28} />
    </a>
  )
}

export default WhatsAppButton