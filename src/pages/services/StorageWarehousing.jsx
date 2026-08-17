import ServiceTemplate from './ServiceTemplate'
import { services } from '../../data/services'

const StorageWarehousing = () => {
  const service = services.find(s => s.id === 'storage-warehousing')
  return <ServiceTemplate service={service} />
}

export default StorageWarehousing