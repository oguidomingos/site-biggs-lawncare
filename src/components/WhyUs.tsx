import { Award, Clock, ThumbsUp, Repeat } from 'lucide-react'

const reasons = [
  {
    icon: <Award className="w-7 h-7" />,
    title: 'Professional Results',
    description:
      'Donald Biggins brings years of lawn care expertise to every property. Clean cuts, precise edging, and attention to detail that shows.',
  },
  {
    icon: <ThumbsUp className="w-7 h-7" />,
    title: 'Fair & Honest Pricing',
    description:
      'Straightforward quotes with no hidden fees. You know exactly what you are paying for before any work begins. No surprises, ever.',
  },
  {
    icon: <Repeat className="w-7 h-7" />,
    title: 'Consistent & Reliable',
    description:
      'Same crew, same quality, every visit. Biggs Lawncare shows up on schedule and delivers consistent results week after week.',
  },
  {
    icon: <Clock className="w-7 h-7" />,
    title: 'Seasonal Expertise',
    description:
      'Cleveland weather is tough on lawns. We know the local climate and adapt our care to keep your property thriving through every season.',
  },
]

export default function WhyUs() {
  return (
    <section id="why-us" className="py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <span className="text-brand-400 text-sm font-semibold uppercase tracking-wider">
            Why Choose Us
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-white">
            Cleveland&apos;s Lawn Care Pros
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reasons.map((reason) => (
            <div
              key={reason.title}
              className="flex gap-5 bg-dark-800/50 border border-dark-700/50 rounded-xl p-6 sm:p-8"
            >
              <div className="shrink-0 w-14 h-14 bg-brand-500/10 rounded-xl flex items-center justify-center text-brand-400">
                {reason.icon}
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-2">{reason.title}</h3>
                <p className="text-sm text-dark-400 leading-relaxed">{reason.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
