import { Leaf, Mail, MapPin } from 'lucide-react'

const services = [
  'Lawn Mowing & Trimming',
  'Fertilization & Weed Control',
  'Landscaping & Bed Maintenance',
  'Hedge & Shrub Trimming',
  'Fall Leaf Removal',
  'Seasonal Cleanups',
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-dark-900 border-t border-dark-700/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="sm:col-span-2 lg:col-span-1">
            <a href="#" className="flex items-center gap-2">
              <div className="w-9 h-9 bg-brand-500 rounded-lg flex items-center justify-center">
                <Leaf className="w-5 h-5 text-white" />
              </div>
              <div className="leading-tight">
                <span className="block text-sm font-bold text-white">Biggs</span>
                <span className="block text-xs text-brand-400">Lawncare</span>
              </div>
            </a>
            <p className="mt-4 text-sm text-dark-400 leading-relaxed">
              Professional lawn care and landscaping services serving Cleveland, OH
              and surrounding areas. Quality you can see, service you can count on.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Services
            </h4>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service}>
                  <a href="#services" className="text-sm text-dark-400 hover:text-brand-400 transition-colors">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              <li>
                <a href="#services" className="text-sm text-dark-400 hover:text-brand-400 transition-colors">
                  Our Services
                </a>
              </li>
              <li>
                <a href="#why-us" className="text-sm text-dark-400 hover:text-brand-400 transition-colors">
                  Why Choose Us
                </a>
              </li>
              <li>
                <a href="#about" className="text-sm text-dark-400 hover:text-brand-400 transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#reviews" className="text-sm text-dark-400 hover:text-brand-400 transition-colors">
                  Reviews
                </a>
              </li>
              <li>
                <a href="#contact" className="text-sm text-dark-400 hover:text-brand-400 transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Contact
            </h4>
            <ul className="space-y-3">
              <li>
                <a href="mailto:nbiggins@alltel.net" className="flex items-center gap-2 text-sm text-dark-400 hover:text-brand-400 transition-colors">
                  <Mail className="w-4 h-4" />
                  nbiggins@alltel.net
                </a>
              </li>
              <li>
                <div className="flex items-center gap-2 text-sm text-dark-400">
                  <MapPin className="w-4 h-4 shrink-0" />
                  Cleveland, OH
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-dark-700/50 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-dark-500">
          <p>&copy; {year} Biggs Lawncare. All rights reserved.</p>
          <p>Proudly Serving Cleveland, OH</p>
        </div>
      </div>
    </footer>
  )
}
