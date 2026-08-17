import ServiceTemplate from './ServiceTemplate'
import { services } from '../../data/services'

const CarBikeTransport = () => {
  const service = services.find(s => s.id === 'car-bike-transport')
  return <ServiceTemplate service={service} />
}

export default CarBikeTransport