import type { Metadata } from 'next'
import {
  FaPassport,
  FaPlane,
  FaGraduationCap,
  FaBriefcase,
  FaUserFriends,
  FaHome,
  FaPhoneAlt,
  FaCheckCircle,
} from 'react-icons/fa'
import { BsWhatsapp } from 'react-icons/bs'

export const metadata: Metadata = {
  title: 'Visa & PRO Services in Dubai | Family, Freelance, Business Visa UAE',
  description:
    'Fast Visa Documents Clearing Services Co. offers family visa, freelance visa, newborn baby visa, investor visa, visa renewal, PRO services & business setup across Dubai and all UAE.',
  keywords: [
    'family visa dubai',
    'freelance visa dubai',
    'new born baby visa uae',
    'investor visa dubai',
    'visa renewal uae',
    'pro services dubai',
  ],
}

const services = [
  {
    icon: FaUserFriends,
    title: 'Family Visa (Wife & Kids)',
    description:
      'Complete family visa services in Dubai & UAE including wife, children and dependent sponsorship with fast approval.',
    features: [
      'Wife & children sponsorship',
      'Document verification',
      'Medical & Emirates ID',
      'Fast processing',
    ],
    gradient: 'from-green-500 to-emerald-400',
  },
  {
    icon: FaPassport,
    title: 'New Born Baby Visa',
    description:
      'Professional newborn baby residence visa services in UAE with full documentation and legal process.',
    features: [
      'Birth certificate processing',
      'Status change assistance',
      'Residency visa',
      'Quick approval',
    ],
    gradient: 'from-pink-500 to-rose-400',
  },
  {
    icon: FaBriefcase,
    title: 'Freelance Visa Dubai (2 Year)',
    description:
      '2 year freelance visa in Dubai for professionals with legal documentation and complete support.',
    features: [
      '2 year freelance visa',
      'Legal documentation',
      'Residency & Emirates ID',
      'Work legally in UAE',
    ],
    gradient: 'from-blue-500 to-cyan-400',
  },
  {
    icon: FaUserFriends,
    title: 'Single Mother Sponsor Visa',
    description:
      'Specialized support for single mother sponsorship visa applications in Dubai & UAE.',
    features: [
      'Child sponsorship',
      'Legal guidance',
      'Approval support',
      'Confidential handling',
    ],
    gradient: 'from-purple-500 to-fuchsia-500',
  },
  {
    icon: FaHome,
    title: 'New Business Setup / Ejari',
    description:
      'Complete new business setup services including Ejari, tenancy contract and documentation.',
    features: [
      'Ejari & tenancy contract',
      'New business setup',
      'Legal documentation',
      'Dubai mainland support',
    ],
    gradient: 'from-yellow-400 to-orange-500',
  },
  {
    icon: FaBriefcase,
    title: 'Partner / Investor Visa',
    description:
      'Investor and partner visa services for entrepreneurs and business owners in UAE.',
    features: [
      'Investor visa',
      'Partner visa',
      'Company documentation',
      'Fast-track approval',
    ],
    gradient: 'from-indigo-500 to-blue-500',
  },
  {
    icon: FaPassport,
    title: 'Visa Renewal UAE',
    description:
      'All UAE visa renewal services with fast processing and professional support.',
    features: [
      'Residence visa renewal',
      'Status change',
      'Medical & Emirates ID',
      'Urgent processing',
    ],
    gradient: 'from-rose-500 to-red-500',
  },
  {
    icon: FaGraduationCap,
    title: 'LLC Renewal & PRO Services',
    description:
      'Complete LLC renewal and professional PRO services across Dubai and all UAE.',
    features: [
      'LLC renewal',
      'Government approvals',
      'PRO services',
      'All UAE coverage',
    ],
    gradient: 'from-gray-700 to-gray-500',
  },
]

export default function ServicesPage() {
  return (
    <div className="min-h-screen">
      {/* HERO */}
      <section className="gradient-bg text-white py-24">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Visa & PRO Services in Dubai
          </h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Fast Visa Documents Clearing Services Company – Trusted visa solutions for families, freelancers, investors & businesses across UAE
          </p>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2"
              >
                <div className="flex justify-center mb-6">
                  <div
                    className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center shadow-xl`}
                  >
                    <Icon className="text-white text-4xl" />
                  </div>
                </div>

                <h3 className="text-2xl font-bold mb-4 text-center">
                  {service.title}
                </h3>

                <p className="text-gray-600 text-center mb-6">
                  {service.description}
                </p>

                <ul className="space-y-3 mb-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-gray-700">
                      <FaCheckCircle className="text-primary mr-3" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-col gap-3">
                  <a
                    href="tel:0557403838"
                    className="flex items-center justify-center gap-2 bg-primary text-white py-3 rounded-lg font-semibold"
                  >
                    <FaPhoneAlt /> Call Now
                  </a>
                  <a
                    href="https://wa.me/971557403838"
                    target="_blank"
                    className="flex items-center justify-center gap-2 bg-green-600 text-white py-3 rounded-lg font-semibold"
                  >
                    <BsWhatsapp /> WhatsApp
                  </a>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-20 bg-primary text-white text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">
          Need Fast & Reliable Visa Services in UAE?
        </h2>
        <p className="text-lg mb-8">
          Call or WhatsApp Asif PRO today for expert guidance
        </p>
        <a
          href="https://wa.me/971557403838"
          target="_blank"
          className="inline-block bg-white text-primary font-bold px-10 py-4 rounded-xl"
        >
          WhatsApp +971 55 740 3838
        </a>
      </section>
    </div>
  )
}
