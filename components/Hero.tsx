import { FaPhone, FaCheckCircle, FaMapMarkerAlt, FaClock } from 'react-icons/fa'
import { BsWhatsapp } from 'react-icons/bs'

export default function Hero() {
  return (
    <section className="hero-with-bg text-white min-h-screen flex items-center relative overflow-hidden pt-20 md:pt-24 pb-20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=2070&auto=format&fit=crop')",
          }}
        />
        {/* Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/95 via-blue-800/90 to-blue-700/85" />

        {/* Soft Decorative Blobs */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white/5 rounded-full blur-3xl animate-float"></div>
          <div
            className="absolute bottom-20 right-10 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-float"
            style={{ animationDelay: '1s' }}
          ></div>
        </div>
      </div>

      <div className="container-custom relative z-10 py-12 md:py-16">
        <div className="max-w-5xl mx-auto text-center">
          {/* Trust Badges */}
          <div className="flex flex-wrap justify-center gap-3 md:gap-6 mb-6 md:mb-8 animate-fade-in px-4">
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-3 md:px-4 py-2 rounded-full">
              <FaMapMarkerAlt className="text-yellow-400 text-sm md:text-base" />
              <span className="font-semibold text-xs md:text-base whitespace-nowrap">
                Dubai Based
              </span>
            </div>
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-3 md:px-4 py-2 rounded-full">
              <FaCheckCircle className="text-green-400 text-sm md:text-base" />
              <span className="font-semibold text-xs md:text-base whitespace-nowrap">
                Professional Support
              </span>
            </div>
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-3 md:px-4 py-2 rounded-full">
              <FaClock className="text-blue-300 text-sm md:text-base" />
              <span className="font-semibold text-xs md:text-base whitespace-nowrap">
                Fast Processing
              </span>
            </div>
          </div>

          {/* Main Heading */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-4 md:mb-6 animate-slide-up leading-tight px-4">
            Fast Visa
            <br />
            <span className="text-yellow-300">Consultancy in Dubai</span>
          </h1>

          {/* Subheading */}
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl mb-8 md:mb-12 text-blue-100 animate-fade-in max-w-3xl mx-auto leading-relaxed px-4">
            Professional visa services with complete guidance and fast processing
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center items-center animate-slide-up mb-8 md:mb-12 px-4">
            <a
              href="tel:0557403838"
              className="group bg-white text-primary hover:bg-yellow-300 hover:text-primary-dark font-bold text-base md:text-lg px-8 md:px-10 py-4 md:py-5 rounded-xl transition-all duration-300 shadow-2xl hover:shadow-yellow-300/50 transform hover:scale-105 flex items-center gap-3 w-full sm:w-auto sm:min-w-[220px] justify-center"
            >
              <FaPhone className="text-xl md:text-2xl group-hover:animate-bounce" />
              <span>Call Now</span>
            </a>

            <a
              href="https://wa.me/971557403838"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-green-600 hover:bg-green-700 text-white font-bold text-base md:text-lg px-8 md:px-10 py-4 md:py-5 rounded-xl transition-all duration-300 shadow-2xl hover:shadow-green-500/50 transform hover:scale-105 flex items-center gap-3 w-full sm:w-auto sm:min-w-[220px] justify-center"
            >
              <BsWhatsapp className="text-xl md:text-2xl group-hover:animate-bounce" />
              <span>WhatsApp Chat</span>
            </a>
          </div>

          {/* Contact Info */}
          <div className="inline-flex items-center gap-2 md:gap-3 bg-white/10 backdrop-blur-md px-4 md:px-8 py-3 md:py-4 rounded-full animate-fade-in mx-4">
            <FaPhone className="text-yellow-300 text-lg md:text-xl" />
            <a
              href="tel:0557403838"
              className="text-lg md:text-xl lg:text-2xl font-bold hover:text-yellow-300 transition-colors"
            >
              0557403838
            </a>
          </div>

          {/* Stats */}
          <div className="mt-8 md:mt-16 grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6 max-w-4xl mx-auto px-4">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl md:rounded-2xl p-4 md:p-6 transform hover:scale-105 transition-all duration-300">
              <div className="text-3xl md:text-4xl font-bold text-yellow-300 mb-1 md:mb-2">
                1000+
              </div>
              <div className="text-sm md:text-base lg:text-lg text-blue-100">
                Successful Applications
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl md:rounded-2xl p-4 md:p-6 transform hover:scale-105 transition-all duration-300">
              <div className="text-3xl md:text-4xl font-bold text-yellow-300 mb-1 md:mb-2">
                24/7
              </div>
              <div className="text-sm md:text-base lg:text-lg text-blue-100">
                Customer Support
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl md:rounded-2xl p-4 md:p-6 transform hover:scale-105 transition-all duration-300">
              <div className="text-3xl md:text-4xl font-bold text-yellow-300 mb-1 md:mb-2">
                100%
              </div>
              <div className="text-sm md:text-base lg:text-lg text-blue-100">
                Professional Service
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
