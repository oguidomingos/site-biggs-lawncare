import { Leaf, MapPin, Award } from 'lucide-react'

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-28 bg-dark-900/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <span className="text-brand-400 text-sm font-semibold uppercase tracking-wider">
              About
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-white">
              Meet Donald Biggins
            </h2>
            <p className="mt-6 text-dark-300 leading-relaxed">
              Donald Biggins founded Biggs Lawncare with a passion for creating
              beautiful outdoor spaces. What started as a neighborhood service has
              grown into one of Cleveland&apos;s trusted lawn care providers.
            </p>
            <p className="mt-4 text-dark-300 leading-relaxed">
              From residential lawns to commercial properties, Donald and his team
              bring the same dedication to every job. They understand Cleveland&apos;s
              unique climate challenges and use that knowledge to keep your lawn
              healthy and green from spring through fall.
            </p>

            <div className="mt-8 flex flex-wrap gap-6">
              <div className="flex items-center gap-3 text-dark-300">
                <Award className="w-5 h-5 text-brand-400" />
                <span>Experienced Pro</span>
              </div>
              <div className="flex items-center gap-3 text-dark-300">
                <MapPin className="w-5 h-5 text-brand-400" />
                <span>Cleveland, OH</span>
              </div>
              <div className="flex items-center gap-3 text-dark-300">
                <Leaf className="w-5 h-5 text-brand-400" />
                <span>Full-Service Lawn Care</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square bg-dark-800 rounded-2xl border border-dark-700/50 flex items-center justify-center overflow-hidden">
              <div className="text-center p-8">
                <div className="w-24 h-24 bg-brand-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Leaf className="w-12 h-12 text-brand-400" />
                </div>
                <p className="text-2xl font-bold text-white">Biggs</p>
                <p className="text-lg font-semibold text-brand-400">Lawncare</p>
                <p className="mt-2 text-dark-400 text-sm">
                  Cleveland&apos;s trusted lawn care professionals
                </p>
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-brand-500/5 rounded-2xl -z-10" />
          </div>
        </div>
      </div>
    </section>
  )
}
