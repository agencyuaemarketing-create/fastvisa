import Link from 'next/link'
import { FaPassport, FaPlane, FaBriefcase, FaUserFriends, FaArrowRight } from 'react-icons/fa'

export default function Services() {
  const services = [
    {
      icon: <FaPlane className="text-5xl" />,
      title: 'Tourist Visa',
      description: 'Fast processing of tourist visas for UAE and international destinations with complete documentation support.',
      link: '/services'
    },
    {
      icon: <FaBriefcase className="text-5xl" />,
      title: 'Work Permit',
      description: 'Professional assistance for work permits and employment visas with expert guidance throughout the process.',
      link: '/services'
    },
    {
      icon: <FaPassport className="text-5xl" />,
      title: 'Business Visa',
      description: 'Comprehensive business visa solutions for entrepreneurs and corporate clients with fast-track processing.',
      link: '/services'
    },
    {
      icon: <FaUserFriends className="text-5xl" />,
      title: 'Family Visa',
      description: 'Complete support for family reunion visas including spouse and dependent visa applications.',
      link: '/services'
    }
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
          {services.map((service, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-3 group"
            >
              <div className="text-primary mb-6 group-hover:scale-110 transition-transform duration-300 flex justify-center">
                {service.icon}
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
          ))}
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
