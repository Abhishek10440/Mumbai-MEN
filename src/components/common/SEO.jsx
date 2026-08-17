import { Helmet } from 'react-helmet-async'
import { SEO } from '../../utils/seo'

const SEOComponent = ({ page, customTitle, customDescription }) => {
  const seoData = SEO[page] || SEO.home
  
  const title = customTitle || seoData.title
  const description = customDescription || seoData.description
  const keywords = seoData.keywords || 'packers and movers, shifting services, Mumbai'
  const url = seoData.url || 'https://mumbaimanpackers.com/'
  
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content="website" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <link rel="canonical" href={url} />
    </Helmet>
  )
}

export default SEOComponent