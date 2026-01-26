import Link from 'next/link'
import Image from 'next/image'
import { FaArrowRight } from 'react-icons/fa'

export default function Services() {
  const services = [
    {
      title: 'Family Visa (Wife & Kids)',
      description:
        'Complete family visa services in UAE including wife and children sponsorship with fast processing.',
      image: '/family-visa.jpeg',
    },
    {
      title: 'New Born Baby Visa',
      description:
        'New born baby residence visa services in Dubai & all UAE with full documentation support.',
      image: '/newborn-visa.png',
    },
    {
      title: 'Freelance Visa Dubai (2 Year)',
      description:
        '2 year Dubai freelance visa with legal documentation and quick approval process.',
      image: '/freelance-visa.png',
    },
    {
      title: 'Single Mother Sponsor Visa',
      description:
        'Professional assistance for single mother sponsorship visa in UAE.',
      image: '/single-mother-visa.png',
    },
    {
      title: 'New Business Setup',
      description:
        'Online Ejari, tenancy contract and complete new business setup services in Dubai.',
      image: '/business-setup.png',
    },
    {
      title: 'Partner / Investor Visa',
      description:
        'Investor and partner visa services for business owners across UAE.',
      image: '/investor-visa.png',
    },
    {
      title: 'Visa Renewal UAE',
      description:
        'All UAE visa renewal services with quick processing and expert guidance.',
      image: '/visa-renewal.png',
    },
    {
      title: 'LLC Renewal & PRO Services',
      description:
        'LLC renewal and complete PRO services available all over UAE.',
      image: '/pro-services.png',
    },
  ]

  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-primary">
            Our Visa & PRO Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Fast Visa Documents Clearing Services Company – All UAE
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group"
            >
              <div className="relative h-48 w-full">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              <div className="p-6 text-center">
                <h3 className="text-xl font-bold mb-3 text-gray-800">
                  {service.title}
                </h3>

                <p className="text-gray-600 mb-5 text-sm leading-relaxed">
                  {service.description}
                </p>

                <Link
                  href="https://wa.me/971557403838"
                  target="_blank"
                  className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-4 transition-all duration-300"
                >
                  <span>WhatsApp Now</span>
                  <FaArrowRight />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-14">
          <Link
            href="https://wa.me/971557403838"
            target="_blank"
            className="inline-block bg-primary hover:bg-primary-dark text-white font-bold text-lg px-10 py-4 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Call & WhatsApp: +971 55 740 3838
          </Link>
        </div>
      </div>
    </section>
  )
}
