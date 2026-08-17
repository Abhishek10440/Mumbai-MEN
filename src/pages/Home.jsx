import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2, Clock, House, MapPin, PackageCheck, Phone, Shield, Star, Truck, Users } from 'lucide-react'
import Testimonials from '../components/home/Testimonials'
import SEO from '../components/common/SEO'

const services = [
  { title: 'Home Shifting', desc: 'Careful packing and smooth relocation for every home.', link: '/services/local-shifting', icon: House, image: '/image/services/household-shifting.jpg' },
  { title: 'Office Relocation', desc: 'Organised moves that keep your business running.', link: '/services/office-relocation', icon: Users, image: '/image/services/office-shifting.jpg' },
  { title: 'Car & Bike Transport', desc: 'Reliable, secure vehicle transportation services.', link: '/services/car-bike-transport', icon: Shield, image: '/image/services/car-bike-transport.jpg' },
  { title: 'Intercity Moving', desc: 'Door-to-door relocation across cities in India.', link: '/services/intercity-shifting', icon: MapPin, image: '/image/services/intercity-shifting.jpg' },
  { title: 'Storage Solutions', desc: 'Safe, flexible storage whenever you need it.', link: '/services/storage-warehousing', icon: PackageCheck, image: '/image/services/storage-warehouse.jpg' },
  { title: 'Goods Transport', desc: 'Dedicated transport for commercial and personal goods.', link: '/services/transportation', icon: Truck, image: '/image/services/transportation.jpg' },
]

const Home = () => (
  <div>
    <SEO page="home" />

    <section className="home-hero bg-gradient-hero">
      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-14 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div className="hero-copy">
          <div className="flex flex-wrap gap-3">
            <span className="badge"><Star size={14} className="fill-current" /> Trusted Since 2015</span>
            <span className="badge badge--green">4.9 ★ Rated</span>
          </div>
          <h1 className="mt-6 text-4xl font-extrabold leading-[1.1] text-slate-900 sm:text-5xl lg:text-6xl">
            Packers and Movers in <span className="text-gradient">Kandivali East</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">
            Safe, affordable and professional shifting services for homes, offices and vehicles across Mumbai and India.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link to="/get-quote" className="hero-primary-button">Get Free Quote <ArrowRight size={18} /></Link>
            <a href="tel:+917366005363" className="hero-secondary-button glass"><Phone size={18} /> Call Now</a>
          </div>
          <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-slate-600">
            <span className="flex items-center gap-2"><Shield size={18} className="text-primary-600" /> Insured shifting</span>
            <span className="flex items-center gap-2"><Star size={18} className="fill-yellow-400 text-yellow-400" /> 5-star service</span>
            <span className="flex items-center gap-2"><Clock size={18} className="text-primary-600" /> On-time delivery</span>
          </div>
        </div>

        <div className="hero-visual relative">
          <div className="hero-image-frame glass"><img src="/image/services/household-shifting.jpg" alt="Mumbai Man professional packing service" /></div>
          <div className="hero-stat hero-stat--one glass">10+ Years Experience</div>
          <div className="hero-stat hero-stat--two glass">500+ Happy Customers</div>
        </div>
      </div>
    </section>

    <section className="bg-white py-8">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-y-7 px-4 text-center sm:grid-cols-4">
        {[['10+', 'Years experience'], ['500+', 'Happy customers'], ['1,000+', 'Moves completed'], ['24/7', 'Support available']].map(([number, label]) => (
          <div key={label} className="border-r border-indigo-100 px-3 last:border-0 sm:last:border-0">
            <p className="text-2xl font-extrabold text-primary-600 sm:text-3xl">{number}</p>
            <p className="mt-1 text-xs font-medium text-slate-500 sm:text-sm">{label}</p>
          </div>
        ))}
      </div>
    </section>

    <section className="bg-gradient-soft py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-[.16em] text-primary-600">Our services</p>
          <h2 className="mt-3 text-3xl font-extrabold text-slate-900 md:text-4xl">Everything you need for an easier move.</h2>
          <p className="mt-4 text-slate-600">Complete packing and moving solutions, tailored around your requirements.</p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ title, desc, link, icon: Icon, image }) => (
            <Link key={title} to={link} className="glass glass-hover group overflow-hidden rounded-2xl">
              <div className="relative h-48 overflow-hidden">
                <img src={image} alt={title} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 flex h-11 w-11 items-center justify-center rounded-xl bg-white/80 text-primary-600 backdrop-blur-sm"><Icon size={22} /></div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-900 transition group-hover:text-primary-600">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{desc}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-primary-600">Know more <ArrowRight size={16} /></span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>

    <section className="bg-white py-16 md:py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
        <div className="overflow-hidden rounded-2xl shadow-glass"><img src="/image/services/transportation.jpg" alt="Mumbai Man moving truck" className="h-full min-h-72 w-full object-cover" /></div>
        <div>
          <p className="text-sm font-bold uppercase tracking-[.16em] text-primary-600">Why Mumbai Man</p>
          <h2 className="mt-3 text-3xl font-extrabold text-slate-900 md:text-4xl">Your belongings deserve careful hands.</h2>
          <p className="mt-5 leading-relaxed text-slate-600">From the first box to final placement, our trained team manages every detail with care, planning and clear communication.</p>
          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            {['Trained moving professionals', 'Quality packing materials', 'Transparent pricing', 'Timely delivery'].map((item) => <div key={item} className="glass flex items-center gap-3 rounded-xl p-4 text-sm font-semibold text-slate-700"><CheckCircle2 size={19} className="shrink-0 text-primary-600" />{item}</div>)}
          </div>
          <Link to="/about" className="mt-8 inline-flex items-center gap-2 font-bold text-primary-600 hover:text-primary-700">Learn more about us <ArrowRight size={17} /></Link>
        </div>
      </div>
    </section>

    <Testimonials />

    <section className="bg-gradient-primary py-16 text-white">
      <div className="mx-auto max-w-3xl px-4 text-center">
        <h2 className="text-3xl font-extrabold md:text-4xl">Ready to plan your move?</h2>
        <p className="mt-4 text-indigo-100">Get a personalised estimate from our Mumbai moving team today.</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row"><Link to="/get-quote" className="rounded-full bg-white px-7 py-3.5 font-bold text-primary-700 shadow-lg hover:-translate-y-1">Get a free quote</Link><a href="tel:+917366005363" className="rounded-full border border-white/40 px-7 py-3.5 font-bold hover:bg-white/10">Call +91 73660 05363</a></div>
      </div>
    </section>
  </div>
)

export default Home
