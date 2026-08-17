export const services = [
  {
    id: 'local-shifting',
    title: 'Local Shifting',
    slug: 'local-shifting',
    shortDesc: 'Safe and affordable home shifting within Mumbai',
    fullDesc: 'We provide professional local shifting services in Mumbai. Our team handles everything from packing to unloading with care. Whether you are moving from one flat to another within Kandivali or shifting to any Mumbai suburb, we make it stress-free.',
    image: '/image/services/household-shifting.jpg',
    icon: 'Truck',
    features: [
      'Professional packing with high-quality materials',
      'Safe transportation within Mumbai',
      'On-time pickup and delivery',
      'Experienced and trained movers',
      'Insurance coverage for your belongings',
      'Transparent pricing with no hidden charges'
    ],
    cities: ['Kandivali', 'Borivali', 'Malad', 'Andheri', 'Dadar', 'Goregaon'],
    // ✅ NEW: Maharashtra + India Coverage
    coverage: {
      maharashtra: ['Mumbai', 'Thane', 'Navi Mumbai', 'Pune', 'Nagpur', 'Nashik', 'Aurangabad', 'Solapur', 'Kolhapur', 'Amravati'],
      india: ['Delhi', 'Bangalore', 'Chennai', 'Hyderabad', 'Ahmedabad', 'Surat', 'Jaipur', 'Lucknow', 'Kanpur', 'Nagpur']
    }
  },
  {
    id: 'office-relocation',
    title: 'Office Relocation',
    slug: 'office-relocation',
    shortDesc: 'Hassle-free office and commercial shifting',
    fullDesc: 'We specialize in office relocations. Our team ensures minimal downtime for your business. From IT equipment to heavy furniture, we handle everything with precision and care.',
    image: '/image/services/office-shifting.jpg',
    icon: 'Building',
    features: [
      'Minimal business downtime during shifting',
      'Safe handling of IT equipment and furniture',
      'Professional packing and unpacking',
      'Assembly and disassembly of office furniture',
      'Secure transportation of important documents',
      'Insurance coverage for office assets'
    ],
    cities: ['Kandivali', 'Borivali', 'Malad', 'BKC', 'Andheri', 'Thane'],
    coverage: {
      maharashtra: ['Mumbai', 'Thane', 'Navi Mumbai', 'Pune', 'Nagpur', 'Nashik'],
      india: ['Delhi', 'Bangalore', 'Chennai', 'Hyderabad', 'Ahmedabad', 'Pune']
    }
  },
  {
    id: 'car-bike-transport',
    title: 'Car & Bike Transport',
    slug: 'car-bike-transport',
    shortDesc: 'Secure vehicle transportation services',
    fullDesc: 'We transport cars, bikes, and other vehicles safely across Mumbai and India. Your vehicle is safe with our insured and tracked transport solutions.',
    image: '/image/services/car-bike-transport.jpg',
    icon: 'Car',
    features: [
      'Safe and secure vehicle transportation',
      'Open and closed carrier options available',
      'Insurance coverage for your vehicle',
      'Door-to-door pickup and delivery',
      'Real-time tracking of your vehicle',
      'Professional handling by experts'
    ],
    cities: ['Mumbai', 'Pune', 'Delhi', 'Bangalore', 'Chennai', 'Hyderabad'],
    coverage: {
      maharashtra: ['Mumbai', 'Pune', 'Nagpur', 'Nashik', 'Aurangabad', 'Solapur'],
      india: ['Delhi', 'Bangalore', 'Chennai', 'Hyderabad', 'Ahmedabad', 'Surat', 'Jaipur', 'Lucknow']
    }
  },
  {
    id: 'intercity-shifting',
    title: 'Intercity Shifting',
    slug: 'intercity-shifting',
    shortDesc: 'Reliable shifting across cities in India',
    fullDesc: 'We provide professional intercity shifting services across India. Your belongings are safe with our insured and tracked transportation across all major cities.',
    image: '/image/services/intercity-shifting.jpg',
    icon: 'Globe',
    features: [
      'Pan-India shifting services',
      'Professional packing with high-quality materials',
      'GPS tracking of your belongings',
      'Insurance coverage for safe transit',
      'Timely delivery across all cities',
      'Door-to-door pickup and delivery'
    ],
    cities: ['Mumbai', 'Pune', 'Delhi', 'Bangalore', 'Chennai', 'Hyderabad', 'Ahmedabad'],
    coverage: {
      maharashtra: ['Mumbai', 'Pune', 'Nagpur', 'Nashik', 'Aurangabad', 'Solapur', 'Kolhapur', 'Amravati'],
      india: ['Delhi', 'Bangalore', 'Chennai', 'Hyderabad', 'Ahmedabad', 'Surat', 'Jaipur', 'Lucknow', 'Kanpur', 'Nagpur', 'Indore', 'Bhopal', 'Patna', 'Varanasi']
    }
  },
  {
    id: 'storage-warehousing',
    title: 'Storage & Warehousing',
    slug: 'storage-warehousing',
    shortDesc: 'Safe and secure storage facilities',
    fullDesc: 'We provide storage and warehousing services with free pickup and drop facility. Your goods are safe with 24/7 security and climate-controlled storage.',
    image: '/image/services/storage-warehouse.jpg',
    icon: 'Warehouse',
    features: [
      'Secure storage facility',
      'Free pickup and drop facility',
      '24/7 security monitoring',
      'Climate controlled storage',
      'Easy access to your goods',
      'Affordable pricing'
    ],
    cities: ['Mumbai', 'Thane', 'Navi Mumbai'],
    coverage: {
      maharashtra: ['Mumbai', 'Thane', 'Navi Mumbai', 'Pune', 'Nagpur'],
      india: ['Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Hyderabad']
    }
  },
  {
    id: 'transportation',
    title: 'Transportation Services',
    slug: 'transportation',
    shortDesc: 'Owned trucks for goods transportation',
    fullDesc: 'We have our own fleet of trucks for transporting household and commercial goods across India. Reliable and affordable transportation services.',
    image: '/image/services/transportation.jpg',
    icon: 'Truck',
    features: [
      'Owned fleet of modern trucks',
      'Pan-India transportation service',
      'Competitive and transparent pricing',
      'Reliable and on-time delivery',
      'Household and commercial goods',
      'Professional drivers'
    ],
    cities: ['Mumbai', 'Pune', 'Delhi', 'Bangalore', 'Chennai', 'Ahmedabad'],
    coverage: {
      maharashtra: ['Mumbai', 'Thane', 'Navi Mumbai', 'Pune', 'Nagpur', 'Nashik', 'Aurangabad', 'Solapur', 'Kolhapur', 'Amravati', 'Chandrapur', 'Jalgaon'],
      india: ['Delhi', 'Bangalore', 'Chennai', 'Hyderabad', 'Ahmedabad', 'Surat', 'Jaipur', 'Lucknow', 'Kanpur', 'Nagpur', 'Indore', 'Bhopal', 'Patna', 'Varanasi', 'Kolkata', 'Cochin']
    }
  }
]