'use client'

import { FaPhone } from 'react-icons/fa'
import { BsWhatsapp } from 'react-icons/bs'

export default function FloatingButtons() {
  return (
    <>
      {/* WhatsApp Button */}
      <a
        href="https://wa.me/971557403838"
        target="_blank"
        rel="noopener noreferrer"
        className="floating-button bottom-6 right-6 bg-green-600 hover:bg-green-700"
        aria-label="WhatsApp"
      >
        <BsWhatsapp className="text-white text-3xl" />
      </a>

      {/* Call Button */}
      <a
        href="tel:0557403838"
        className="floating-button bottom-24 right-6 bg-primary hover:bg-primary-dark"
        aria-label="Call"
      >
        <FaPhone className="text-white text-2xl" />
      </a>
    </>
  )
}
