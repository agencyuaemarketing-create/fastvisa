import {
  FaCheckCircle,
  FaClock,
  FaUserTie,
  FaShieldAlt,
  FaHandshake,
  FaGlobe,
} from 'react-icons/fa'

export default function WhyChooseUs() {
  const reasons = [
    {
      icon: FaUserTie,
      title: 'Expert Team',
      description:
        'Experienced professionals with deep knowledge of visa and immigration processes',
      gradient: 'from-purple-500 to-indigo-500',
    },
    {
      icon: FaClock,
      title: 'Fast Processing',
      description:
        'Quick turnaround times without compromising on accuracy and compliance',
      gradient: 'from-blue-500 to-cyan-400',
    },
    {
      icon: FaCheckCircle,
      title: 'High Success Rate',
      description:
        'Proven track record of successful visa applications and satisfied clients',
      gradient: 'from-green-500 to-emerald-400',
    },
    {
      icon: FaShieldAlt,
      title: 'Trusted Service',
      description:
        'Transparent processes and reliable support throughout your visa journey',
      gradient: 'from-yellow-400 to-orange-500',
    },
    {
      icon: FaHandshake,
      title: 'Personalized Support',
      description:
        'Dedicated assistance tailored to your specific visa requirements',
      gradient: 'from-pink-500 to-rose-500',
    },
    {
      icon: FaGlobe,
      title: 'Dubai Based',
      description:
        'Local expertise with direct access to UAE immigration authorities',
      gradient: 'from-indigo-500 to-blue-500',
    },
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
          {reasons.map((reason, index) => {
            const Icon = reason.icon
            return (
              <div
                key={index}
                className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                {/* 3D Multi-Color Icon */}
                <div className="flex justify-center mb-6">
                  <div
                    className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${reason.gradient} flex items-center justify-center shadow-xl transform transition-all duration-300 hover:scale-110`}
                  >
                    <Icon className="text-white text-4xl drop-shadow-lg" />
                  </div>
                </div>

                <h3 className="text-2xl font-bold mb-4 text-gray-800 text-center">
                  {reason.title}
                </h3>
                <p className="text-gray-600 leading-relaxed text-center">
                  {reason.description}
                </p>
              </div>
            )
          })}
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
