import type { Metadata } from 'next'
import {
  FaPassport,
  FaPlane,
  FaGraduationCap,
  FaBriefcase,
  FaUserFriends,
  FaHome,
  FaPhoneAlt,
} from 'react-icons/fa'
import { BsWhatsapp } from 'react-icons/bs'

export const metadata: Metadata = {
  title: 'Our Services - Visa & Immigration Consultancy Dubai',
  description:
    'Fast Visa Consultant offers comprehensive visa services including tourist visas, work permits, business visas, family visas, and more. Professional guidance and fast processing in Dubai, UAE.',
  keywords: [
    'visa services Dubai',
    'tourist visa UAE',
    'work permit Dubai',
    'business visa services',
    'family visa Dubai',
    'immigration services UAE',
  ],
}

const services = [
  {
    icon: FaPlane,
    title: 'Tourist Visa Services',
    description:
      'Fast processing of tourist visas for UAE and international destinations. Complete documentation support and guidance for hassle-free travel.',
    features: ['Quick processing', 'Documentation assistance', 'Multiple entry options', 'Competitive rates'],
    gradient: 'from-blue-500 to-cyan-400',
  },
  {
    icon: FaBriefcase,
    title: 'Work Permit & Employment Visa',
    description:
      'Professional assistance for work permits and employment visas in UAE. We handle all aspects from application to approval.',
    features: ['Employment visa processing', 'Work permit applications', 'Labor card assistance', 'Document verification'],
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    icon: FaPassport,
    title: 'Business Visa Services',
    description:
      'Comprehensive business visa solutions for entrepreneurs and corporate clients. Fast-track processing for business travelers.',
    features: ['Business visa applications', 'Investor visa support', 'Trade license assistance', 'Corporate packages'],
    gradient: 'from-yellow-400 to-orange-500',
  },
  {
    icon: FaUserFriends,
    title: 'Family Visa Services',
    description:
      'Reunite with your loved ones through our family visa services. Complete support for spouse and dependent visas in UAE.',
    features: ['Spouse visa processing', 'Dependent visa applications', 'Family residency permits', 'Documentation guidance'],
    gradient: 'from-green-500 to-emerald-400',
  },
  {
    icon: FaGraduationCap,
    title: 'Student Visa Services',
    description:
      'Student visa processing for UAE and international universities. Complete guidance for educational visa requirements.',
    features: ['Student visa applications', 'University documentation', 'Visa extension services', 'Educational consulting'],
    gradient: 'from-indigo-500 to-blue-500',
  },
  {
    icon: FaHome,
    title: 'Residence Visa Services',
    description:
      'Professional support for residence visa applications, renewals, and modifications in UAE.',
    features: ['New residence permits', 'Visa renewals', 'Status changes', 'Emirates ID assistance'],
    gradient: 'from-rose-500 to-red-500',
  },
]

export default function ServicesPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="gradient-bg text-white py-20">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Our Visa & Immigration Services
          </h1>
          <p className="text-xl md:text-2xl text-blue-100">
            Comprehensive visa solutions with professional guidance and fast processing
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
                >
                  {/* 3D Gradient Icon */}
                  <div className="flex justify-center mb-6">
                    <div
                      className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center shadow-xl transform transition-transform duration-300 hover:scale-110`}
                    >
                      <Icon className="text-white text-4xl drop-shadow-lg" />
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold mb-4 text-gray-800 text-center">
                    {service.title}
                  </h3>

                  <p className="text-gray-600 mb-6 leading-relaxed text-center">
                    {service.description}
                  </p>

                  <ul className="space-y-3 mb-6">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-gray-700">
                        <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-col gap-3 pt-4 border-t border-gray-200">
                    <a
                      href="tel:0557403838"
                      className="flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white font-semibold py-3 rounded-lg transition"
                    >
                      <FaPhoneAlt />
                      Call Now
                    </a>
                    <a
                      href="https://wa.me/971557403838"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg transition"
                    >
                      <BsWhatsapp />
                      WhatsApp
                    </a>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
