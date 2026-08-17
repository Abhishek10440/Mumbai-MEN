import ServiceTemplate from './ServiceTemplate'
import { services } from '../../data/services'

const OfficeRelocation = () => {
  const service = services.find(s => s.id === 'office-relocation')
  return <ServiceTemplate service={service} />
}

export default OfficeRelocation