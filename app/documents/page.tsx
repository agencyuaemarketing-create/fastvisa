import type { Metadata } from 'next'
import { FaCheckCircle, FaPhoneAlt } from 'react-icons/fa'
import { BsWhatsapp } from 'react-icons/bs'

export const metadata: Metadata = {
  title: 'Visa Documents Required | Family Visa, Residence Visa UAE',
  description:
    'Complete list of documents required for Family Visa, Wife & Kids Visa, and Residence Visa in Dubai and UAE. Contact Asif PRO for fast processing.',
  keywords: [
    'family visa documents uae',
    'wife visa documents dubai',
    'kids visa documents uae',
    'residence visa documents uae',
  ],
}

export default function DocumentsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* HERO */}
      <section className="gradient-bg text-white py-20">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Visa Documents Required
          </h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Complete documents checklist for Family Visa & Residence Visa in Dubai and all UAE
          </p>
        </div>
      </section>

      {/* DOCUMENTS SECTION */}
      <section className="section-padding">
        <div className="container-custom grid md:grid-cols-2 gap-8">

          {/* FAMILY VISA – WIFE */}
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h2 className="text-2xl font-bold mb-6 text-primary">
              Family Visa – Wife Documents
            </h2>
            <ul className="space-y-4 text-gray-700">
              <li className="flex items-start">
                <FaCheckCircle className="text-primary mt-1 mr-3" />
                Sponsor Emirates ID (Original)
              </li>
              <li className="flex items-start">
                <FaCheckCircle className="text-primary mt-1 mr-3" />
                Sponsor Passport & Visa Copy
              </li>
              <li className="flex items-start">
                <FaCheckCircle className="text-primary mt-1 mr-3" />
                Wife Passport Copy
              </li>
              <li className="flex items-start">
                <FaCheckCircle className="text-primary mt-1 mr-3" />
                Marriage Certificate (Attested)
              </li>
              <li className="flex items-start">
                <FaCheckCircle className="text-primary mt-1 mr-3" />
                One Passport Size Photograph
              </li>
            </ul>
          </div>

          {/* FAMILY VISA – KIDS */}
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h2 className="text-2xl font-bold mb-6 text-primary">
              Family Visa – Kids Documents
            </h2>
            <ul className="space-y-4 text-gray-700">
              <li className="flex items-start">
                <FaCheckCircle className="text-primary mt-1 mr-3" />
                Sponsor Emirates ID (Original)
              </li>
              <li className="flex items-start">
                <FaCheckCircle className="text-primary mt-1 mr-3" />
                Sponsor Passport & Visa Copy
              </li>
              <li className="flex items-start">
                <FaCheckCircle className="text-primary mt-1 mr-3" />
                Child Passport Copy
              </li>
              <li className="flex items-start">
                <FaCheckCircle className="text-primary mt-1 mr-3" />
                Birth Certificate Copy
              </li>
              <li className="flex items-start">
                <FaCheckCircle className="text-primary mt-1 mr-3" />
                One Passport Size Photograph
              </li>
            </ul>
          </div>

          {/* RESIDENCE VISA */}
          <div className="bg-white rounded-2xl p-8 shadow-lg md:col-span-2">
            <h2 className="text-2xl font-bold mb-6 text-primary text-center">
              Residence Visa – Required Documents
            </h2>
            <ul className="space-y-4 text-gray-700 max-w-xl mx-auto">
              <li className="flex items-start">
                <FaCheckCircle className="text-primary mt-1 mr-3" />
                Passport Copy
              </li>
              <li className="flex items-start">
                <FaCheckCircle className="text-primary mt-1 mr-3" />
                One Passport Size Photograph
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary text-white text-center">
        <h2 className="text-3xl font-bold mb-4">
          Need Help With Visa Documents?
        </h2>
        <p className="text-lg mb-8">
          Contact Asif PRO for fast and reliable visa processing in UAE
        </p>
        <div className="flex flex-col md:flex-row justify-center gap-4">
          <a
            href="tel:0557403838"
            className="flex items-center justify-center gap-2 bg-white text-primary font-bold px-8 py-4 rounded-xl"
          >
            <FaPhoneAlt /> Call Now
          </a>
          <a
            href="https://wa.me/971557403838"
            target="_blank"
            className="flex items-center justify-center gap-2 bg-green-600 text-white font-bold px-8 py-4 rounded-xl"
          >
            <BsWhatsapp /> WhatsApp
          </a>
        </div>
      </section>
    </div>
  )
}
