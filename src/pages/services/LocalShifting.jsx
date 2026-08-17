import ServiceTemplate from './ServiceTemplate'
import { services } from '../../data/services'

const LocalShifting = () => {
  const service = services.find(s => s.id === 'local-shifting')
  return <ServiceTemplate service={service} />
}

export default LocalShifting