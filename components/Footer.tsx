import Link from 'next/link'
import { FaFacebook, FaInstagram, FaLinkedin, FaTwitter, FaPhone, FaMapMarkerAlt, FaEnvelope } from 'react-icons/fa'
import { BsWhatsapp } from 'react-icons/bs'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer */}
      <div className="container-custom py-12 md:py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold mb-4 text-white">Fast Visa Consultant</h3>
            <p className="text-gray-300 mb-4 leading-relaxed">
              Professional visa and immigration consultancy services in Dubai, UAE. Your trusted partner for fast and reliable visa processing.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-primary transition-colors" aria-label="Facebook">
                <FaFacebook className="text-2xl" />
              </a>
              <a href="#" className="text-gray-300 hover:text-primary transition-colors" aria-label="Instagram">
                <FaInstagram className="text-2xl" />
              </a>
              <a href="#" className="text-gray-300 hover:text-primary transition-colors" aria-label="LinkedIn">
                <FaLinkedin className="text-2xl" />
              </a>
              <a href="#" className="text-gray-300 hover:text-primary transition-colors" aria-label="Twitter">
                <FaTwitter className="text-2xl" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-bold mb-4">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-gray-300 hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-300 hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-gray-300 hover:text-primary transition-colors">
                  Our Services
                </Link>
              </li>
              <li>
                <Link href="/location" className="text-gray-300 hover:text-primary transition-colors">
                  Location
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-primary transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xl font-bold mb-4">Our Services</h4>
            <ul className="space-y-3 text-gray-300">
              <li>Tourist Visa Services</li>
              <li>Work Permit & Employment</li>
              <li>Business Visa Services</li>
              <li>Family Visa Services</li>
              <li>Student Visa Services</li>
              <li>Residence Visa Services</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xl font-bold mb-4">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-primary mt-1 flex-shrink-0" />
                <span className="text-gray-300">Dubai, United Arab Emirates</span>
              </li>
              <li className="flex items-start gap-3">
                <FaPhone className="text-primary mt-1 flex-shrink-0" />
                <a href="tel:0557403838" className="text-gray-300 hover:text-primary transition-colors">
                  0557403838
                </a>
              </li>
              <li className="flex items-start gap-3">
                <BsWhatsapp className="text-green-500 mt-1 flex-shrink-0" />
                <a 
                  href="https://wa.me/971557403838" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-primary transition-colors"
                >
                  +971 55 740 3838
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-800">
        <div className="container-custom py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-center md:text-left">
              © {currentYear} Fast Visa Consultant. All rights reserved.
            </p>
            <p className="text-gray-400 text-center md:text-right">
              Owned by <span className="text-primary font-semibold">Mr. Asif</span> | Dubai, UAE
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
