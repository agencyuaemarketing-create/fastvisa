import type { Metadata } from 'next'
import { FaPassport, FaPlane, FaGraduationCap, FaBriefcase, FaUserFriends, FaHome, FaPhoneAlt } from 'react-icons/fa'
import { BsWhatsapp } from 'react-icons/bs'

export const metadata: Metadata = {
  title: 'Our Services - Visa & Immigration Consultancy Dubai',
  description: 'Fast Visa Consultant offers comprehensive visa services including tourist visas, work permits, business visas, family visas, and more. Professional guidance and fast processing in Dubai, UAE.',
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
    icon: <FaPlane className="text-5xl" />,
    title: 'Tourist Visa Services',
    description: 'Fast processing of tourist visas for UAE and international destinations. Complete documentation support and guidance for hassle-free travel.',
    features: ['Quick processing', 'Documentation assistance', 'Multiple entry options', 'Competitive rates']
  },
  {
    icon: <FaBriefcase className="text-5xl" />,
    title: 'Work Permit & Employment Visa',
    description: 'Professional assistance for work permits and employment visas in UAE. We handle all aspects from application to approval.',
    features: ['Employment visa processing', 'Work permit applications', 'Labor card assistance', 'Document verification']
  },
  {
    icon: <FaPassport className="text-5xl" />,
    title: 'Business Visa Services',
    description: 'Comprehensive business visa solutions for entrepreneurs and corporate clients. Fast-track processing for business travelers.',
    features: ['Business visa applications', 'Investor visa support', 'Trade license assistance', 'Corporate packages']
  },
  {
    icon: <FaUserFriends className="text-5xl" />,
    title: 'Family Visa Services',
    description: 'Reunite with your loved ones through our family visa services. Complete support for spouse and dependent visas in UAE.',
    features: ['Spouse visa processing', 'Dependent visa applications', 'Family residency permits', 'Documentation guidance']
  },
  {
    icon: <FaGraduationCap className="text-5xl" />,
    title: 'Student Visa Services',
    description: 'Student visa processing for UAE and international universities. Complete guidance for educational visa requirements.',
    features: ['Student visa applications', 'University documentation', 'Visa extension services', 'Educational consulting']
  },
  {
    icon: <FaHome className="text-5xl" />,
    title: 'Residence Visa Services',
    description: 'Professional support for residence visa applications, renewals, and modifications in UAE.',
    features: ['New residence permits', 'Visa renewals', 'Status changes', 'Emirates ID assistance']
  }
]

export default function ServicesPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="gradient-bg text-white py-20">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center animate-fade-in">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Our Visa & Immigration Services
            </h1>
            <p className="text-xl md:text-2xl text-blue-100">
              Comprehensive visa solutions with professional guidance and fast processing
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary">
              Professional Visa Services in Dubai
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              We offer a complete range of visa and immigration services tailored to meet your specific needs. Our experienced team ensures smooth processing and successful outcomes.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {services.map((service, index) => (
              <div 
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="text-primary mb-6 flex justify-center">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4 text-gray-800 text-center">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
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
                    className="flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300"
                  >
                    <FaPhoneAlt />
                    Call Now
                  </a>
                  <a 
                    href="https://wa.me/971557403838"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300"
                  >
                    <BsWhatsapp />
                    WhatsApp
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Additional Services */}
          <div className="bg-white rounded-2xl p-8 md:p-12 shadow-xl">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 text-primary">
              Additional Services
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                'Visa Status Check',
                'Document Translation',
                'Attestation Services',
                'Visa Cancellation',
                'Emirates ID Services',
                'Medical Test Coordination',
                'Visa Extension Support',
                'Immigration Consulting'
              ].map((service, index) => (
                <div 
                  key={index}
                  className="flex items-center gap-3 p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg hover:shadow-md transition-all duration-300"
                >
                  <div className="w-3 h-3 bg-primary rounded-full flex-shrink-0"></div>
                  <span className="font-semibold text-gray-800">{service}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Our Services */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-primary">
              Why Choose Our Services?
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold text-xl">
                    1
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-gray-800">Expert Guidance</h3>
                  <p className="text-gray-600">
                    Our experienced team provides professional advice and complete support throughout the visa process.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold text-xl">
                    2
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-gray-800">Fast Processing</h3>
                  <p className="text-gray-600">
                    We ensure quick turnaround times while maintaining accuracy and compliance with regulations.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold text-xl">
                    3
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-gray-800">Complete Documentation</h3>
                  <p className="text-gray-600">
                    We handle all paperwork and documentation, making the process hassle-free for you.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold text-xl">
                    4
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-gray-800">Transparent Process</h3>
                  <p className="text-gray-600">
                    Clear communication and regular updates on your application status every step of the way.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="gradient-bg text-white section-padding">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Need Visa Assistance?
            </h2>
            <p className="text-xl mb-8 text-blue-100">
              Contact us today for professional consultation and fast visa processing
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:0557403838" className="btn-primary inline-block">
                Call: 0557403838
              </a>
              <a 
                href="https://wa.me/971557403838" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn-secondary inline-block"
              >
                WhatsApp Chat
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
