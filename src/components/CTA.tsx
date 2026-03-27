import { Mail, ArrowRight } from 'lucide-react'

export default function CTA() {
  return (
    <section className="py-20 sm:py-28 bg-dark-900/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="relative bg-gradient-to-br from-brand-500/10 via-dark-800 to-dark-800 border border-brand-500/20 rounded-2xl p-8 sm:p-12 lg:p-16 text-center overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-500/5 rounded-full blur-3xl" />
          <div className="relative">
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              Ready for a Better Lawn?
            </h2>
            <p className="mt-4 text-dark-300 max-w-xl mx-auto text-lg">
              Get a free estimate for professional lawn care. We&apos;ll assess your
              property and put together a plan that fits your needs and budget.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="mailto:nbiggins@alltel.net"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-brand-500 hover:bg-brand-400 text-white font-bold text-lg px-8 py-4 rounded-xl transition-colors shadow-lg shadow-brand-500/20"
              >
                <Mail className="w-5 h-5" />
                Email for a Quote
              </a>
              <a
                href="#contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-brand-400 hover:text-brand-300 font-semibold text-lg transition-colors"
              >
                Send a Message
                <ArrowRight className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
