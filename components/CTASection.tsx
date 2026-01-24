import { FaPhone } from 'react-icons/fa'
import { BsWhatsapp } from 'react-icons/bs'

export default function CTASection() {
  return (
    <section className="gradient-bg text-white section-padding relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container-custom relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Start Your Visa Application?
          </h2>
          <p className="text-xl md:text-2xl mb-12 text-blue-100 leading-relaxed">
            Get in touch with our expert team today for professional consultation and fast visa processing
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12">
            <a
              href="tel:0557403838"
              className="group bg-white text-primary hover:bg-yellow-300 hover:text-primary-dark font-bold text-lg px-10 py-5 rounded-xl transition-all duration-300 shadow-2xl transform hover:scale-105 flex items-center gap-3 min-w-[260px] justify-center"
            >
              <FaPhone className="text-2xl group-hover:animate-bounce" />
              <span>Call: 0557403838</span>
            </a>
            <a
              href="https://wa.me/971557403838"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-green-600 hover:bg-green-700 text-white font-bold text-lg px-10 py-5 rounded-xl transition-all duration-300 shadow-2xl transform hover:scale-105 flex items-center gap-3 min-w-[260px] justify-center"
            >
              <BsWhatsapp className="text-2xl group-hover:animate-bounce" />
              <span>WhatsApp Chat</span>
            </a>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
              <div className="text-3xl mb-3">⚡</div>
              <h3 className="text-xl font-bold mb-2">Fast Processing</h3>
              <p className="text-blue-100">Quick turnaround for urgent visa needs</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
              <div className="text-3xl mb-3">✅</div>
              <h3 className="text-xl font-bold mb-2">Expert Guidance</h3>
              <p className="text-blue-100">Professional support at every step</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
              <div className="text-3xl mb-3">🏆</div>
              <h3 className="text-xl font-bold mb-2">Trusted Service</h3>
              <p className="text-blue-100">Thousands of successful applications</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
