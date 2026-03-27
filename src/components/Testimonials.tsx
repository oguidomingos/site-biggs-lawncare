import { Star, Quote } from 'lucide-react'

interface Testimonial {
  name: string
  text: string
  rating: number
}

const testimonials: Testimonial[] = [
  {
    name: 'Karen W.',
    text: 'Biggs Lawncare has been maintaining our property for two seasons now. Consistent, reliable, and our lawn has never looked better. Donald is professional and easy to work with.',
    rating: 5,
  },
  {
    name: 'Steve & Pam L.',
    text: 'They did a full fall cleanup and leaf removal for us. The crew was fast, thorough, and left our yard spotless. Great pricing compared to other services in Cleveland.',
    rating: 5,
  },
  {
    name: 'Brian T.',
    text: 'I switched from another lawn service to Biggs and the difference is night and day. Crisp edges, clean cuts, and they actually show up when they say they will. Highly recommend.',
    rating: 5,
  },
]

export default function Testimonials() {
  return (
    <section id="reviews" className="py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <span className="text-brand-400 text-sm font-semibold uppercase tracking-wider">
            Testimonials
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-white">
            What Our Customers Say
          </h2>
          <p className="mt-4 text-dark-300">
            Cleveland homeowners trust Biggs Lawncare for quality work and reliable service.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((review) => (
            <div
              key={review.name}
              className="bg-dark-800/50 border border-dark-700/50 rounded-xl p-6 sm:p-8 flex flex-col"
            >
              <Quote className="w-8 h-8 text-brand-500/30 mb-4" />
              <p className="text-dark-300 leading-relaxed flex-1">{review.text}</p>
              <div className="mt-6 pt-4 border-t border-dark-700/50 flex items-center justify-between">
                <span className="font-semibold text-white">{review.name}</span>
                <div className="flex gap-0.5">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-brand-400 text-brand-400" />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
