import {
  Scissors,
  TreePine,
  Leaf,
  Sprout,
  Snowflake,
  Flower2,
} from 'lucide-react'

interface ServiceItem {
  icon: React.ReactNode
  title: string
  description: string
}

const services: ServiceItem[] = [
  {
    icon: <Scissors className="w-6 h-6" />,
    title: 'Lawn Mowing & Trimming',
    description: 'Weekly and bi-weekly mowing with crisp edging and trimming. Consistent cuts that keep your lawn looking sharp all season.',
  },
  {
    icon: <Sprout className="w-6 h-6" />,
    title: 'Fertilization & Weed Control',
    description: 'Custom fertilization programs and targeted weed treatments. Build a thick, healthy lawn that crowds out weeds naturally.',
  },
  {
    icon: <Flower2 className="w-6 h-6" />,
    title: 'Landscaping & Bed Maintenance',
    description: 'Garden bed design, mulching, planting, and seasonal maintenance. Add curb appeal with professional landscaping.',
  },
  {
    icon: <TreePine className="w-6 h-6" />,
    title: 'Hedge & Shrub Trimming',
    description: 'Precision hedge trimming and shrub shaping. Keep your property borders neat, tidy, and professionally maintained.',
  },
  {
    icon: <Leaf className="w-6 h-6" />,
    title: 'Fall Leaf Removal',
    description: 'Complete leaf cleanup, blowing, raking, and hauling. Get your property ready for winter without lifting a finger.',
  },
  {
    icon: <Snowflake className="w-6 h-6" />,
    title: 'Seasonal Cleanups',
    description: 'Spring and fall property cleanups. Debris removal, bed prep, gutter clearing, and everything needed to transition between seasons.',
  },
]

export default function Services() {
  return (
    <section id="services" className="py-20 sm:py-28 bg-dark-900/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <span className="text-brand-400 text-sm font-semibold uppercase tracking-wider">What We Do</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-white">
            Complete Lawn Care Services
          </h2>
          <p className="mt-4 text-dark-300 max-w-2xl mx-auto">
            From weekly mowing to seasonal cleanups, Biggs Lawncare has everything
            your property needs to look its best year-round.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((service) => (
            <div
              key={service.title}
              className="group bg-dark-800/50 hover:bg-dark-800 border border-dark-700/50 hover:border-brand-500/30 rounded-xl p-6 transition-all duration-300"
            >
              <div className="w-12 h-12 bg-brand-500/10 group-hover:bg-brand-500/20 rounded-lg flex items-center justify-center text-brand-400 mb-4 transition-colors">
                {service.icon}
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{service.title}</h3>
              <p className="text-sm text-dark-400 leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
