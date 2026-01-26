'use client'

import { useState } from 'react'
import Link from 'next/link'
import { FaBars, FaTimes, FaPhone } from 'react-icons/fa'
import { BsWhatsapp } from 'react-icons/bs'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Documents', path: '/documents' }, // ✅ NEW
    { name: 'Location', path: '/locationa' },
    { name: 'Contact', path: '/contacta' },
  ]

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="container-custom">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="text-2xl md:text-3xl font-bold text-primary">
              Fast Visa Consultant
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                className="text-gray-700 hover:text-primary font-semibold transition-colors duration-300 relative group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center space-x-4">
            <a
              href="tel:0557403838"
              className="flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-semibold px-6 py-3 rounded-lg transition"
            >
              <FaPhone />
              Call Now
            </a>
            <a
              href="https://wa.me/971557403838"
              target="_blank"
              className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3 rounded-lg transition"
            >
              <BsWhatsapp />
              WhatsApp
            </a>
          </div>

          {/* Mobile Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-primary text-3xl"
          >
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden py-4">
            <div className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  href={link.path}
                  onClick={() => setIsOpen(false)}
                  className="text-gray-700 hover:text-primary font-semibold py-2 px-4 rounded-lg hover:bg-blue-50 transition"
                >
                  {link.name}
                </Link>
              ))}

              <div className="flex flex-col space-y-3 pt-4 border-t">
                <a
                  href="tel:0557403838"
                  className="flex items-center justify-center gap-2 bg-primary text-white px-6 py-3 rounded-lg"
                >
                  <FaPhone /> Call: 0557403838
                </a>
                <a
                  href="https://wa.me/971557403838"
                  target="_blank"
                  className="flex items-center justify-center gap-2 bg-green-600 text-white px-6 py-3 rounded-lg"
                >
                  <BsWhatsapp /> WhatsApp Chat
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
