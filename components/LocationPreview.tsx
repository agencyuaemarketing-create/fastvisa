import Link from 'next/link'
import { FaMapMarkerAlt, FaDirections } from 'react-icons/fa'

export default function LocationPreview() {
  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-primary">
              Visit Our Dubai Office
            </h2>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Our office is conveniently located in Dubai, UAE. We welcome both walk-in clients and scheduled appointments for visa consultations.
            </p>
            
            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-4 bg-white p-6 rounded-xl shadow-lg">
                <FaMapMarkerAlt className="text-primary text-3xl flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-bold mb-2 text-gray-800">Location</h3>
                  <p className="text-gray-600 text-lg">Dubai, United Arab Emirates</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4 bg-white p-6 rounded-xl shadow-lg">
                <div className="text-primary text-3xl flex-shrink-0">🕐</div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-gray-800">Office Hours</h3>
                  <p className="text-gray-600">Sunday - Thursday: 9:00 AM - 6:00 PM</p>
                  <p className="text-gray-600">Saturday: 10:00 AM - 4:00 PM</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                href="/location"
                className="inline-flex items-center justify-center gap-3 bg-primary hover:bg-primary-dark text-white font-bold px-8 py-4 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                <FaDirections className="text-xl" />
                <span>Get Directions</span>
              </Link>
              <Link 
                href="/contact"
                className="inline-flex items-center justify-center gap-3 bg-gray-800 hover:bg-gray-900 text-white font-bold px-8 py-4 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                <span>Contact Us</span>
              </Link>
            </div>
          </div>

          {/* Map Preview */}
          <div className="rounded-2xl overflow-hidden shadow-2xl h-[500px]">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d462565.91124777746!2d54.897847!3d25.076022!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f43496ad9c645%3A0xbde66e5084295162!2sDubai%20-%20United%20Arab%20Emirates!5e0!3m2!1sen!2s!4v1234567890"
              width="100%"
              height="500"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Dubai Location"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  )
}
