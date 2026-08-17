import { Helmet } from 'react-helmet-async'

const Schema = ({ type, data }) => {
  const generateSchema = () => {
    switch (type) {
      case 'LocalBusiness':
        return {
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          "name": "Mumbai Man Packers & Movers",
          "image": "https://mumbaimanpackers.com/logo.png",
          "telephone": "+917366005363",
          "email": "Info.mumbaiman@gmail.com",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Lokhandwala, Kandivali East",
            "addressLocality": "Mumbai",
            "addressRegion": "Maharashtra",
            "postalCode": "400101",
            "addressCountry": "IN"
          },
          "geo": {
            "@type": "GeoCoordinates",
            "latitude": 19.1987,
            "longitude": 72.8487
          },
          "openingHours": "Mo-Sa 08:00-20:00",
          "priceRange": "₹₹"
        }
      
      case 'Service':
        return {
          "@context": "https://schema.org",
          "@type": "Service",
          "serviceType": data?.serviceType || "Shifting Services",
          "provider": {
            "@type": "LocalBusiness",
            "name": "Mumbai Man Packers & Movers"
          },
          "areaServed": data?.areaServed || "Mumbai, India"
        }
      
      case 'Article':
        return {
          "@context": "https://schema.org",
          "@type": "Article",
          "headline": data?.headline || "Professional Packers and Movers in Mumbai",
          "description": data?.description || "Best packers and movers in Kandivali, Mumbai.",
          "author": {
            "@type": "Organization",
            "name": "Mumbai Man Packers & Movers"
          }
        }
      
      default:
        return null
    }
  }

  const schema = generateSchema()
  if (!schema) return null

  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(schema)}
      </script>
    </Helmet>
  )
}

export default Schema