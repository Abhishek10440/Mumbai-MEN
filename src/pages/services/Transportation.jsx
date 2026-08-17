import ServiceTemplate from './ServiceTemplate'
import { services } from '../../data/services'

const Transportation = () => {
  const service = services.find(s => s.id === 'transportation')
  return <ServiceTemplate service={service} />
}

export default Transportation