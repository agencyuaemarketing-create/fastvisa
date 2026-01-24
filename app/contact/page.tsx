import type { Metadata } from 'next'
import ContactForm from '@/components/ContactForm'
import { FaPhone, FaMapMarkerAlt, FaEnvelope, FaClock } from 'react-icons/fa'
import { BsWhatsapp } from 'react-icons/bs'

export const metadata: Metadata = {
  title: 'Contact Us - Fast Visa Consultant Dubai',
  description: 'Get in touch with Fast Visa Consultant for professional visa services in Dubai. Call us at 0557403838 or send a WhatsApp message for instant support.',
  keywords: [
    'contact visa consultant Dubai',
    'visa consultant phone number',
    'Fast Visa Consultant contact',
    'visa services Dubai contact',
  ],
}

export default function ContactPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="gradient-bg text-white py-20">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center animate-fade-in">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Contact Us
            </h1>
            <p className="text-xl md:text-2xl text-blue-100">
              We&apos;re here to help with all your visa and immigration needs
            </p>
          </div>
        </div>
      </section>

      {/* Contact Information & Form */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6 text-primary">
                  Get in Touch
                </h2>
                <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                  Have questions about our visa services? Need consultation for your immigration needs? We&apos;re here to help! Reach out to us through any of the following channels.
                </p>
              </div>

              {/* Contact Cards */}
              <div className="space-y-4">
                <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                      <FaPhone className="text-white text-xl" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2 text-gray-800">Phone</h3>
                      <a 
                        href="tel:0557403838"
                        className="text-lg text-primary font-bold hover:text-primary-dark transition-colors"
                      >
                        0557403838
                      </a>
                      <p className="text-gray-600 mt-2">Call us for immediate assistance</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <BsWhatsapp className="text-white text-xl" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2 text-gray-800">WhatsApp</h3>
                      <a 
                        href="https://wa.me/971557403838"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-lg text-green-700 font-bold hover:text-green-800 transition-colors"
                      >
                        +971 55 740 3838
                      </a>
                      <p className="text-gray-600 mt-2">Message us anytime for quick response</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                      <FaMapMarkerAlt className="text-white text-xl" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2 text-gray-800">Location</h3>
                      <p className="text-gray-700 font-semibold">Dubai, United Arab Emirates</p>
                      <a 
                        href="/location"
                        className="text-primary hover:text-primary-dark font-semibold mt-2 inline-block"
                      >
                        View on map →
                      </a>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                      <FaClock className="text-white text-xl" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2 text-gray-800">Office Hours</h3>
                      <div className="text-gray-700 space-y-1">
                        <p>Sunday - Thursday: 9:00 AM - 6:00 PM</p>
                        <p>Saturday: 10:00 AM - 4:00 PM</p>
                        <p className="text-sm text-gray-600 mt-2">Phone & WhatsApp available 24/7</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Action Buttons */}
              <div className="space-y-4 pt-4">
                <a 
                  href="tel:0557403838"
                  className="flex items-center justify-center gap-3 bg-primary hover:bg-primary-dark text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 w-full"
                >
                  <FaPhone className="text-xl" />
                  <span>Call Now: 0557403838</span>
                </a>
                <a 
                  href="https://wa.me/971557403838"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 w-full"
                >
                  <BsWhatsapp className="text-xl" />
                  <span>WhatsApp Chat</span>
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <div className="bg-white rounded-2xl p-8 shadow-xl">
                <h3 className="text-2xl font-bold mb-6 text-primary">Send Us a Message</h3>
                <ContactForm />
              </div>
            </div>
          </div>

          {/* Map Section */}
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
            <div className="p-6 bg-gradient-to-r from-primary to-primary-light">
              <h3 className="text-2xl font-bold text-white text-center">Find Us on the Map</h3>
            </div>
            <div className="h-[450px]">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d462565.91124777746!2d54.897847!3d25.076022!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f43496ad9c645%3A0xbde66e5084295162!2sDubai%20-%20United%20Arab%20Emirates!5e0!3m2!1sen!2s!4v1234567890"
                width="100%"
                height="450"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Fast Visa Consultant Dubai Location"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-primary">
            Frequently Asked Questions
          </h2>
          <div className="max-w-4xl mx-auto space-y-6">
            {[
              {
                question: 'What are your office hours?',
                answer: 'Our office is open Sunday to Thursday from 9:00 AM to 6:00 PM, and Saturday from 10:00 AM to 4:00 PM. However, you can reach us via phone or WhatsApp 24/7.'
              },
              {
                question: 'How can I schedule a consultation?',
                answer: 'You can schedule a consultation by calling us at 0557403838 or sending a WhatsApp message. We also accept walk-in clients during office hours.'
              },
              {
                question: 'Do you offer emergency visa services?',
                answer: 'Yes, we provide expedited visa processing services for urgent cases. Contact us immediately to discuss your requirements.'
              },
              {
                question: 'What documents do I need for visa application?',
                answer: 'Required documents vary depending on the visa type. Contact us for a detailed checklist specific to your visa requirements.'
              }
            ].map((faq, index) => (
              <div key={index} className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 shadow-lg">
                <h3 className="text-xl font-bold mb-3 text-gray-800">{faq.question}</h3>
                <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="gradient-bg text-white section-padding">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-xl mb-8 text-blue-100">
              Contact us today for expert visa consultation and fast processing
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
                WhatsApp Now
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
