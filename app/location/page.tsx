import type { Metadata } from 'next'
import { FaMapMarkerAlt, FaPhone, FaDirections } from 'react-icons/fa'
import { BsWhatsapp } from 'react-icons/bs'

export const metadata: Metadata = {
  title: 'Our Location - Fast Visa Consultant Dubai Office',
  description: 'Visit Fast Visa Consultant office in Dubai, UAE. Find our location, get directions, and contact us for professional visa consultancy services.',
  keywords: [
    'Fast Visa Consultant location',
    'visa office Dubai',
    'Dubai visa consultant address',
    'visa services near me Dubai',
  ],
}

export default function LocationPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="gradient-bg text-white py-20">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center animate-fade-in">
            <FaMapMarkerAlt className="text-6xl mb-6 mx-auto" />
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Our Location in Dubai
            </h1>
            <p className="text-xl md:text-2xl text-blue-100">
              Visit our office for professional visa consultancy services
            </p>
          </div>
        </div>
      </section>

      {/* Location Details */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-8 text-primary">
                  Visit Our Dubai Office
                </h2>
                <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                  Our office is conveniently located in Dubai, UAE. We welcome walk-in consultations and scheduled appointments. Our team is ready to assist you with all your visa and immigration needs.
                </p>
              </div>

              {/* Contact Cards */}
              <div className="space-y-4">
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 shadow-lg">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                      <FaMapMarkerAlt className="text-white text-xl" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-800">Address</h3>
                  </div>
                  <p className="text-lg text-gray-700 font-semibold">
                    Dubai, United Arab Emirates
                  </p>
                </div>

                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 shadow-lg">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                      <FaPhone className="text-white text-xl" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-800">Phone</h3>
                  </div>
                  <a 
                    href="tel:0557403838"
                    className="text-lg text-primary font-bold hover:text-primary-dark transition-colors"
                  >
                    0557403838
                  </a>
                </div>

                <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 shadow-lg">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center">
                      <BsWhatsapp className="text-white text-xl" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-800">WhatsApp</h3>
                  </div>
                  <a 
                    href="https://wa.me/971557403838"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-lg text-green-700 font-bold hover:text-green-800 transition-colors"
                  >
                    Chat with us on WhatsApp
                  </a>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-4 pt-4">
                <a 
                  href="tel:0557403838"
                  className="flex items-center justify-center gap-3 bg-primary hover:bg-primary-dark text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  <FaPhone className="text-xl" />
                  <span>Call Now: 0557403838</span>
                </a>
                <a 
                  href="https://wa.me/971557403838"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  <BsWhatsapp className="text-xl" />
                  <span>WhatsApp Chat</span>
                </a>
              </div>
            </div>

            {/* Map */}
            <div className="space-y-6">
              <div className="bg-white rounded-2xl shadow-2xl overflow-hidden h-[500px]">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d462565.91124777746!2d54.897847!3d25.076022!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f43496ad9c645%3A0xbde66e5084295162!2sDubai%20-%20United%20Arab%20Emirates!5e0!3m2!1sen!2s!4v1234567890"
                  width="100%"
                  height="500"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Fast Visa Consultant Dubai Location"
                ></iframe>
              </div>
              <a 
                href="https://maps.google.com/?q=Dubai,UAE"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 bg-gray-800 hover:bg-gray-900 text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                <FaDirections className="text-xl" />
                <span>Get Directions</span>
              </a>
            </div>
          </div>

          {/* Office Hours */}
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 text-primary">
              Office Hours
            </h2>
            <div className="max-w-2xl mx-auto">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white rounded-xl p-6 shadow-lg">
                  <h3 className="text-xl font-bold mb-4 text-gray-800">Working Days</h3>
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex justify-between">
                      <span className="font-semibold">Sunday - Thursday</span>
                      <span>9:00 AM - 6:00 PM</span>
                    </li>
                    <li className="flex justify-between">
                      <span className="font-semibold">Saturday</span>
                      <span>10:00 AM - 4:00 PM</span>
                    </li>
                  </ul>
                </div>
                <div className="bg-white rounded-xl p-6 shadow-lg">
                  <h3 className="text-xl font-bold mb-4 text-gray-800">Contact Available</h3>
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-center gap-2">
                      <FaPhone className="text-primary" />
                      <span>Phone: Always Available</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <BsWhatsapp className="text-green-600" />
                      <span>WhatsApp: 24/7 Support</span>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="mt-6 text-center">
                <p className="text-lg text-gray-700">
                  <strong className="text-primary">Note:</strong> We recommend calling ahead to schedule an appointment for personalized consultation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Visit Us */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-primary">
            Why Visit Our Office?
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl text-white">👨‍💼</span>
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">In-Person Consultation</h3>
              <p className="text-gray-600">
                Meet our experts face-to-face for detailed discussions about your visa requirements
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl text-white">📄</span>
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">Document Verification</h3>
              <p className="text-gray-600">
                Get your documents checked and verified on the spot for accuracy
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl text-white">⚡</span>
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">Immediate Processing</h3>
              <p className="text-gray-600">
                Start your visa application process immediately with our efficient team
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="gradient-bg text-white section-padding">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Visit Us?
            </h2>
            <p className="text-xl mb-8 text-blue-100">
              Contact us before your visit to ensure we can provide you with the best service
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
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
