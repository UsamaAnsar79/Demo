import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const Services = () => {
  const services = [
    {
      icon: (
        <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none">
          <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      title: "Emergency Plumbing",
      description: "24/7 emergency plumbing services for urgent issues like burst pipes, severe leaks, and clogged drains. Our team responds quickly to minimize damage.",
      image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=600&q=80",
      features: ["24/7 availability", "Fast response time", "Emergency repairs"]
    },
    {
      icon: (
        <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none">
          <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" stroke="currentColor" strokeWidth="2"/>
          <path d="M12 6v6l4 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      ),
      title: "Leak Detection",
      description: "Advanced leak detection using state-of-the-art equipment to locate and repair hidden leaks with minimal disruption to your property.",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
      features: ["Non-invasive detection", "Thermal imaging", "Acoustic sensors"]
    },
    {
      icon: (
        <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none">
          <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      title: "Sewer Line Repair",
      description: "Complete sewer line solutions from inspection to repair, using trenchless technology for faster, cleaner results without digging up your yard.",
      image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=600&q=80",
      features: ["Trenchless repair", "Video inspection", "Root removal"]
    },
    {
      icon: (
        <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none">
          <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M9 22V12h6v10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      title: "Gas Line Installation",
      description: "Professional gas line installation and repair services with safety-first approach and full compliance with local regulations and codes.",
      image: "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=600&q=80",
      features: ["Code compliant", "Safety certified", "Pressure testing"]
    },
    {
      icon: (
        <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none">
          <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      title: "Drain Cleaning",
      description: "Professional drain cleaning services to clear blockages and restore proper flow. We handle everything from minor clogs to major obstructions.",
      image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=600&q=80",
      features: ["Hydro jetting", "Snake/auger", "Preventive maintenance"]
    },
    {
      icon: (
        <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none">
          <path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2"/>
        </svg>
      ),
      title: "Water Heater Services",
      description: "Installation, repair, and maintenance of all types of water heaters including tankless, traditional, and solar water heating systems.",
      image: "https://images.unsplash.com/photo-1613685044678-0a9ae422cf5a?w=600&q=80",
      features: ["All brands", "Tankless experts", "Energy efficient"]
    },
    {
      icon: (
        <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none">
          <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2"/>
          <path d="M3 9h18M9 21V9" stroke="currentColor" strokeWidth="2"/>
        </svg>
      ),
      title: "Bathroom Renovation",
      description: "Complete bathroom plumbing services for renovations, including fixture installation, pipe relocation, and system upgrades.",
      image: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=600&q=80",
      features: ["Full remodels", "Fixture installation", "Custom designs"]
    },
    {
      icon: (
        <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none">
          <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      title: "Pipe Repair & Replacement",
      description: "Expert pipe repair and replacement services for all types of piping materials, from copper to PEX to cast iron.",
      image: "https://images.unsplash.com/photo-1581092921461-39b0f4e79c24?w=600&q=80",
      features: ["All pipe types", "Minimal disruption", "Long-term solutions"]
    }
  ]

  return (
    <>
      {/* Page Header */}
      <section className="bg-navy pt-28 sm:pt-32 pb-16 sm:pb-20">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-subtitle">Our Services</span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6">
              Professional Plumbing Solutions
            </h1>
            <p className="text-white/70 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto px-4">
              From routine maintenance to complex installations, we provide comprehensive plumbing services with guaranteed satisfaction.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <div className="grid sm:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                className="group bg-light rounded-xl sm:rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-500"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="grid sm:grid-cols-2">
                  {/* Image */}
                  <div className="relative h-48 sm:h-56 md:h-full overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/50 to-transparent"></div>
                  </div>

                  {/* Content */}
                  <div className="p-4 sm:p-6 lg:p-8">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 rounded-lg sm:rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-3 sm:mb-4">
                      {service.icon}
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-navy mb-2 sm:mb-3">{service.title}</h3>
                    <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-3 sm:mb-4 line-clamp-3 sm:line-clamp-none">{service.description}</p>

                    {/* Features */}
                    <ul className="space-y-1 sm:space-y-2 mb-4 sm:mb-6">
                      {service.features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-2 text-xs sm:text-sm text-gray-600">
                          <svg className="w-3 h-3 sm:w-4 sm:h-4 text-primary flex-shrink-0" viewBox="0 0 24 24" fill="none">
                            <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2 text-primary font-semibold text-xs sm:text-sm group-hover:gap-3 transition-all"
                    >
                      Get Service
                      <svg className="w-3 h-3 sm:w-4 sm:h-4" viewBox="0 0 24 24" fill="none">
                        <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 sm:py-24 bg-light">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <motion.div
            className="text-center max-w-2xl mx-auto mb-10 sm:mb-16 px-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-subtitle">Our Process</span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-navy mb-3 sm:mb-4">
              How we work
            </h2>
            <p className="text-gray-600 text-sm sm:text-base">
              Our streamlined process ensures you get the best service from start to finish.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {[
              { step: "01", title: "Contact Us", desc: "Reach out via phone, email, or our online form." },
              { step: "02", title: "Assessment", desc: "We evaluate the issue and provide a detailed quote." },
              { step: "03", title: "Service", desc: "Our experts complete the work efficiently." },
              { step: "04", title: "Follow-up", desc: "We ensure your complete satisfaction." }
            ].map((item, index) => (
              <motion.div
                key={index}
                className="text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="w-14 h-14 sm:w-16 sm:h-16 lg:w-20 lg:h-20 bg-primary text-white rounded-full flex items-center justify-center text-lg sm:text-xl lg:text-2xl font-bold mx-auto mb-3 sm:mb-4">
                  {item.step}
                </div>
                <h3 className="text-base sm:text-lg lg:text-xl font-bold text-navy mb-1 sm:mb-2">{item.title}</h3>
                <p className="text-gray-600 text-xs sm:text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-24 bg-navy">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3 sm:mb-4">
              Need a plumbing service?
            </h2>
            <p className="text-white/70 text-sm sm:text-base lg:text-lg mb-6 sm:mb-8 max-w-2xl mx-auto px-4">
              Get in touch with us today for a free estimate. We're available 24/7 for emergencies.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4">
              <Link to="/contact" className="btn-primary text-sm sm:text-base">
                Book a Service
              </Link>
              <a href="tel:+15551234567" className="btn-outline !border-white/30 !text-white hover:!bg-white hover:!text-navy text-sm sm:text-base">
                Call: (555) 123-4567
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}

export default Services
