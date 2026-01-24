import Link from 'next/link'
import {
  FaPassport,
  FaPlane,
  FaBriefcase,
  FaUserFriends,
  FaArrowRight,
} from 'react-icons/fa'

export default function Services() {
  const services = [
    {
      icon: FaPlane,
      title: 'Tourist Visa',
      description:
        'Fast processing of tourist visas for UAE and international destinations with complete documentation support.',
      link: '/services',
      gradient: 'from-blue-500 to-cyan-400',
    },
    {
      icon: FaBriefcase,
      title: 'Work Permit',
      description:
        'Professional assistance for work permits and employment visas with expert guidance throughout the process.',
      link: '/services',
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      icon: FaPassport,
      title: 'Business Visa',
      description:
        'Comprehensive business visa solutions for entrepreneurs and corporate clients with fast-track processing.',
      link: '/services',
      gradient: 'from-yellow-400 to-orange-500',
    },
    {
      icon: FaUserFriends,
      title: 'Family Visa',
      description:
        'Complete support for family reunion visas including spouse and dependent visa applications.',
      link: '/services',
      gradient: 'from-green-500 to-emerald-400',
    },
  ]

  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-primary">
            Our Visa Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Professional visa and immigration consultancy services tailored to your needs
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-3 group"
              >
                {/* 3D Multi-Color Icon */}
                <div className="flex justify-center mb-6">
                  <div
                    className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center shadow-xl transform transition-all duration-300 group-hover:scale-110`}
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

                <Link
                  href={service.link}
                  className="flex items-center justify-center gap-2 text-primary hover:text-primary-dark font-semibold group-hover:gap-4 transition-all duration-300"
                >
                  <span>Learn More</span>
                  <FaArrowRight />
                </Link>
              </div>
            )
          })}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/services"
            className="inline-block bg-primary hover:bg-primary-dark text-white font-bold text-lg px-10 py-4 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            View All Services
          </Link>
        </div>
      </div>
    </section>
  )
}
