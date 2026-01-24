import type { Metadata } from 'next'
import Image from 'next/image'
import { FaCheckCircle, FaAward, FaHandshake, FaClock } from 'react-icons/fa'

export const metadata: Metadata = {
  title: 'About Us - Professional Visa Consultancy in Dubai',
  description: 'Learn about Fast Visa Consultant, led by Mr. Asif. We provide professional visa and immigration consultancy services in Dubai with years of expertise and trusted support.',
  keywords: [
    'about Fast Visa Consultant',
    'Mr. Asif visa consultant',
    'Dubai visa company',
    'professional visa services',
    'trusted visa consultant Dubai',
  ],
}

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="gradient-bg text-white py-20">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center animate-fade-in">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              About Fast Visa Consultant
            </h1>
            <p className="text-xl md:text-2xl text-blue-100">
              Your Trusted Partner for Visa & Immigration Services in Dubai
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="animate-slide-up">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-primary">
                Professional Visa Consultancy You Can Trust
              </h2>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                Fast Visa Consultant is a leading visa and immigration consultancy firm based in the heart of Dubai, UAE. We specialize in providing comprehensive visa solutions with a commitment to excellence, transparency, and customer satisfaction.
              </p>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                Under the expert guidance of <strong>Mr. Asif</strong>, our team brings years of experience in navigating the complex world of immigration and visa processing. We understand that each client has unique needs, and we pride ourselves on delivering personalized solutions that ensure success.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Our Dubai-based office serves clients from around the world, offering fast processing, professional support, and complete guidance throughout your visa journey.
              </p>
            </div>
            
            <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-2xl animate-slide-up">
              <div className="absolute inset-0 bg-gradient-to-br from-primary to-primary-light flex items-center justify-center">
                <div className="text-center text-white p-8">
                  <FaAward className="text-8xl mb-6 mx-auto opacity-90" />
                  <h3 className="text-3xl font-bold mb-4">Excellence in Service</h3>
                  <p className="text-xl">Trusted by Thousands of Clients</p>
                </div>
              </div>
            </div>
          </div>

          {/* Leadership */}
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 md:p-12 mb-16">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-primary">
                Meet Our Founder
              </h2>
              <div className="mb-6">
                <h3 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-4">
                  Mr. Asif
                </h3>
                <p className="text-lg text-gray-700 leading-relaxed mb-4">
                  With extensive experience in the visa and immigration industry, Mr. Asif founded Fast Visa Consultant with a vision to provide transparent, efficient, and reliable visa services to clients worldwide.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed">
                  His dedication to customer satisfaction and deep understanding of immigration processes has helped thousands of clients achieve their visa goals successfully.
                </p>
              </div>
            </div>
          </div>

          {/* Core Values */}
          <div className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-primary">
              Our Core Values
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  icon: <FaCheckCircle className="text-5xl mb-4 text-primary" />,
                  title: 'Professional Excellence',
                  description: 'We maintain the highest standards of professionalism in all our services.'
                },
                {
                  icon: <FaClock className="text-5xl mb-4 text-primary" />,
                  title: 'Fast Processing',
                  description: 'Quick turnaround times without compromising on quality and accuracy.'
                },
                {
                  icon: <FaHandshake className="text-5xl mb-4 text-primary" />,
                  title: 'Trusted Support',
                  description: 'Building long-term relationships based on trust and reliability.'
                },
                {
                  icon: <FaAward className="text-5xl mb-4 text-primary" />,
                  title: 'Expert Guidance',
                  description: 'Complete support from experienced professionals at every step.'
                }
              ].map((value, index) => (
                <div key={index} className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 text-center transform hover:-translate-y-2">
                  <div className="flex justify-center">{value.icon}</div>
                  <h3 className="text-xl font-bold mb-3 text-gray-800">{value.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{value.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Why Dubai */}
          <div className="bg-white rounded-2xl p-8 md:p-12 shadow-xl">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 text-primary">
              Why Dubai-Based Expertise Matters
            </h2>
            <div className="max-w-4xl mx-auto">
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                Being based in Dubai gives us unique insights into the UAE&apos;s immigration landscape and regional visa requirements. Our strategic location allows us to provide:
              </p>
              <ul className="space-y-4 text-lg text-gray-700">
                <li className="flex items-start">
                  <FaCheckCircle className="text-primary mt-1 mr-3 flex-shrink-0" />
                  <span>Direct access to UAE immigration authorities and processes</span>
                </li>
                <li className="flex items-start">
                  <FaCheckCircle className="text-primary mt-1 mr-3 flex-shrink-0" />
                  <span>Up-to-date knowledge of regional visa regulations and requirements</span>
                </li>
                <li className="flex items-start">
                  <FaCheckCircle className="text-primary mt-1 mr-3 flex-shrink-0" />
                  <span>Faster processing times through established local connections</span>
                </li>
                <li className="flex items-start">
                  <FaCheckCircle className="text-primary mt-1 mr-3 flex-shrink-0" />
                  <span>In-person consultations at our Dubai office</span>
                </li>
                <li className="flex items-start">
                  <FaCheckCircle className="text-primary mt-1 mr-3 flex-shrink-0" />
                  <span>Cultural understanding and multilingual support</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="gradient-bg text-white section-padding">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Start Your Visa Journey?
            </h2>
            <p className="text-xl mb-8 text-blue-100">
              Contact us today for professional consultation and expert guidance
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:0557403838" className="btn-primary inline-block">
                Call Now: 0557403838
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
