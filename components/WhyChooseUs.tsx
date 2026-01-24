import { FaCheckCircle, FaClock, FaUserTie, FaShieldAlt, FaHandshake, FaGlobe } from 'react-icons/fa'

export default function WhyChooseUs() {
  const reasons = [
    {
      icon: <FaUserTie className="text-5xl" />,
      title: 'Expert Team',
      description: 'Experienced professionals with deep knowledge of visa and immigration processes'
    },
    {
      icon: <FaClock className="text-5xl" />,
      title: 'Fast Processing',
      description: 'Quick turnaround times without compromising on accuracy and compliance'
    },
    {
      icon: <FaCheckCircle className="text-5xl" />,
      title: 'High Success Rate',
      description: 'Proven track record of successful visa applications and satisfied clients'
    },
    {
      icon: <FaShieldAlt className="text-5xl" />,
      title: 'Trusted Service',
      description: 'Transparent processes and reliable support throughout your visa journey'
    },
    {
      icon: <FaHandshake className="text-5xl" />,
      title: 'Personalized Support',
      description: 'Dedicated assistance tailored to your specific visa requirements'
    },
    {
      icon: <FaGlobe className="text-5xl" />,
      title: 'Dubai Based',
      description: 'Local expertise with direct access to UAE immigration authorities'
    }
  ]

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-primary">
            Why Choose Us?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Your trusted partner for professional visa services in Dubai
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <div 
              key={index}
              className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="text-primary mb-6 flex justify-center">
                {reason.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800 text-center">
                {reason.title}
              </h3>
              <p className="text-gray-600 leading-relaxed text-center">
                {reason.description}
              </p>
            </div>
          ))}
        </div>

        {/* Statistics */}
        <div className="mt-16 bg-gradient-to-r from-primary to-primary-light rounded-3xl p-8 md:p-12 text-white">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold mb-2">10+</div>
              <div className="text-xl text-blue-100">Years Experience</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">1000+</div>
              <div className="text-xl text-blue-100">Visas Processed</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">95%</div>
              <div className="text-xl text-blue-100">Success Rate</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">24/7</div>
              <div className="text-xl text-blue-100">Support Available</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
