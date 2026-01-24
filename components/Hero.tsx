import { FaPhone, FaCheckCircle, FaMapMarkerAlt, FaClock } from 'react-icons/fa'
import { BsWhatsapp } from 'react-icons/bs'

export default function Hero() {
  return (
    <section className="hero-gradient text-white min-h-[90vh] flex items-center relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-white/5 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="container-custom relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          {/* Trust Badges */}
          <div className="flex flex-wrap justify-center gap-4 md:gap-8 mb-8 animate-fade-in">
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
              <FaMapMarkerAlt className="text-yellow-400" />
              <span className="font-semibold text-sm md:text-base">Dubai Based</span>
            </div>
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
              <FaCheckCircle className="text-green-400" />
              <span className="font-semibold text-sm md:text-base">Professional Support</span>
            </div>
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
              <FaClock className="text-blue-300" />
              <span className="font-semibold text-sm md:text-base">Fast Processing</span>
            </div>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 animate-slide-up leading-tight">
            Fast & Trusted Visa
            <br />
            <span className="text-yellow-300">Consultancy in Dubai</span>
          </h1>

          {/* Subheading */}
          <p className="text-xl md:text-2xl lg:text-3xl mb-12 text-blue-100 animate-fade-in max-w-3xl mx-auto leading-relaxed">
            Professional visa services with complete guidance and fast processing
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center animate-slide-up mb-12">
            <a
              href="tel:0557403838"
              className="group bg-white text-primary hover:bg-yellow-300 hover:text-primary-dark font-bold text-lg px-10 py-5 rounded-xl transition-all duration-300 shadow-2xl hover:shadow-yellow-300/50 transform hover:scale-105 flex items-center gap-3 min-w-[240px] justify-center"
            >
              <FaPhone className="text-2xl group-hover:animate-bounce" />
              <span>Call Now</span>
            </a>
            <a
              href="https://wa.me/971557403838"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-green-600 hover:bg-green-700 text-white font-bold text-lg px-10 py-5 rounded-xl transition-all duration-300 shadow-2xl hover:shadow-green-500/50 transform hover:scale-105 flex items-center gap-3 min-w-[240px] justify-center"
            >
              <BsWhatsapp className="text-2xl group-hover:animate-bounce" />
              <span>WhatsApp Chat</span>
            </a>
          </div>

          {/* Contact Info */}
          <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-md px-8 py-4 rounded-full animate-fade-in">
            <FaPhone className="text-yellow-300 text-xl" />
            <a href="tel:0557403838" className="text-xl md:text-2xl font-bold hover:text-yellow-300 transition-colors">
              0557403838
            </a>
          </div>

          {/* Additional Info */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 transform hover:scale-105 transition-all duration-300">
              <div className="text-4xl font-bold text-yellow-300 mb-2">1000+</div>
              <div className="text-lg text-blue-100">Successful Applications</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 transform hover:scale-105 transition-all duration-300">
              <div className="text-4xl font-bold text-yellow-300 mb-2">24/7</div>
              <div className="text-lg text-blue-100">Customer Support</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 transform hover:scale-105 transition-all duration-300">
              <div className="text-4xl font-bold text-yellow-300 mb-2">100%</div>
              <div className="text-lg text-blue-100">Professional Service</div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320" className="w-full">
          <path fill="#ffffff" fillOpacity="1" d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,112C672,96,768,96,864,112C960,128,1056,160,1152,160C1248,160,1344,128,1392,112L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
        </svg>
      </div>
    </section>
  )
}
