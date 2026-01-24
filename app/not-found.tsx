import Link from 'next/link'
import { FaHome, FaPhone } from 'react-icons/fa'
import { BsWhatsapp } from 'react-icons/bs'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-50 px-4">
      <div className="max-w-2xl mx-auto text-center">
        <div className="mb-8">
          <h1 className="text-9xl font-bold text-primary mb-4">404</h1>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Page Not Found
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Sorry, we couldn&apos;t find the page you&apos;re looking for. The page might have been moved or doesn&apos;t exist.
          </p>
        </div>

        <div className="space-y-4 mb-8">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-3 bg-primary hover:bg-primary-dark text-white font-bold text-lg px-10 py-4 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            <FaHome className="text-xl" />
            <span>Go to Homepage</span>
          </Link>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-xl">
          <h3 className="text-2xl font-bold mb-4 text-gray-800">Need Help?</h3>
          <p className="text-gray-600 mb-6">
            Contact us directly for visa consultation and assistance
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:0557403838"
              className="inline-flex items-center justify-center gap-3 bg-primary hover:bg-primary-dark text-white font-semibold px-6 py-3 rounded-lg transition-all duration-300"
            >
              <FaPhone />
              <span>Call: 0557403838</span>
            </a>
            <a
              href="https://wa.me/971557403838"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3 rounded-lg transition-all duration-300"
            >
              <BsWhatsapp />
              <span>WhatsApp Chat</span>
            </a>
          </div>
        </div>

        <div className="mt-8 text-gray-500">
          <p>Quick Links:</p>
          <div className="flex flex-wrap justify-center gap-4 mt-4">
            <Link href="/about" className="text-primary hover:text-primary-dark font-semibold">
              About Us
            </Link>
            <Link href="/services" className="text-primary hover:text-primary-dark font-semibold">
              Services
            </Link>
            <Link href="/location" className="text-primary hover:text-primary-dark font-semibold">
              Location
            </Link>
            <Link href="/contact" className="text-primary hover:text-primary-dark font-semibold">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
