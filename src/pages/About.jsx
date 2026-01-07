import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const About = () => {
  const features = [
    "All plumbers fully certified",
    "Water and energy efficient",
    "24/7 emergency availability",
    "Transparent pricing, no hidden fees",
    "100% satisfaction guarantee",
    "Licensed and insured professionals"
  ]

  const team = [
    {
      name: "Robert Anderson",
      role: "Master Plumber",
      image: "https://i.pravatar.cc/300?img=11",
      experience: "20+ years"
    },
    {
      name: "Michael Torres",
      role: "Lead Technician",
      image: "https://i.pravatar.cc/300?img=12",
      experience: "15+ years"
    },
    {
      name: "David Wilson",
      role: "Service Manager",
      image: "https://i.pravatar.cc/300?img=13",
      experience: "12+ years"
    },
    {
      name: "James Cooper",
      role: "Emergency Specialist",
      image: "https://i.pravatar.cc/300?img=14",
      experience: "10+ years"
    }
  ]

  const stats = [
    { number: "25+", label: "Years Experience" },
    { number: "15K+", label: "Projects Completed" },
    { number: "98%", label: "Satisfaction Rate" },
    { number: "50+", label: "Expert Technicians" }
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
            <span className="section-subtitle">About Us</span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6">
              Your Trusted Plumbing Partner
            </h1>
            <p className="text-white/70 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto px-4">
              For over 25 years, Plumbo has been delivering exceptional plumbing services with integrity and professionalism.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="section-subtitle">Our Story</span>
              <h2 className="section-title text-navy mb-6">
                Building trust through quality service
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                Founded in 1998, Plumbo started as a small family-owned business with a simple mission: to provide honest, reliable plumbing services at fair prices. What began in a single truck has grown into a team of over 50 skilled professionals serving the entire metropolitan area.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                Our commitment to excellence has earned us the trust of thousands of homeowners and businesses. We believe in doing the job right the first time, using quality materials, and standing behind our work with comprehensive warranties.
              </p>

              <ul className="grid sm:grid-cols-2 gap-4 mb-8">
                {features.map((feature, index) => (
                  <motion.li
                    key={index}
                    className="flex items-center gap-3"
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <svg className="w-4 h-4 text-primary" viewBox="0 0 24 24" fill="none">
                        <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <span className="text-navy font-medium text-sm">{feature}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="relative rounded-2xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=800&q=80"
                  alt="Our team"
                  className="w-full h-[300px] sm:h-[400px] lg:h-[500px] object-cover"
                />
              </div>
              <div className="absolute -bottom-4 sm:-bottom-8 left-2 sm:-left-8 bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-2xl">
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 bg-primary rounded-lg sm:rounded-xl flex items-center justify-center">
                    <svg className="w-6 h-6 sm:w-8 sm:h-8 text-white" viewBox="0 0 24 24" fill="none">
                      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <div>
                    <span className="text-xl sm:text-2xl font-bold text-navy">100%</span>
                    <p className="text-xs sm:text-sm text-gray-600">Satisfaction Guaranteed</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 sm:py-20 bg-navy">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <span className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-primary">{stat.number}</span>
                <p className="text-white/70 mt-1 sm:mt-2 text-xs sm:text-sm lg:text-base">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Our Team */}
      <section className="py-16 sm:py-24 bg-light">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <motion.div
            className="text-center max-w-2xl mx-auto mb-10 sm:mb-16 px-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-subtitle">Our Team</span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-navy mb-3 sm:mb-4">
              Meet our expert plumbers
            </h2>
            <p className="text-gray-600 text-sm sm:text-base">
              Our team consists of highly skilled, licensed professionals dedicated to providing the best service possible.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                className="bg-white rounded-xl sm:rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="relative h-40 sm:h-52 lg:h-64 overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute bottom-2 right-2 sm:bottom-4 sm:right-4 bg-primary text-white px-2 py-0.5 sm:px-3 sm:py-1 rounded-full text-xs sm:text-sm font-medium">
                    {member.experience}
                  </div>
                </div>
                <div className="p-3 sm:p-4 lg:p-6 text-center">
                  <h3 className="text-sm sm:text-base lg:text-xl font-bold text-navy">{member.name}</h3>
                  <p className="text-gray-600 text-xs sm:text-sm">{member.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
            <motion.div
              className="bg-light rounded-xl sm:rounded-2xl p-6 sm:p-8 lg:p-10"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 bg-primary/10 rounded-lg sm:rounded-xl flex items-center justify-center mb-4 sm:mb-6">
                <svg className="w-6 h-6 sm:w-7 sm:h-7 text-primary" viewBox="0 0 24 24" fill="none">
                  <path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" stroke="currentColor" strokeWidth="2"/>
                  <path d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" stroke="currentColor" strokeWidth="2"/>
                </svg>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-navy mb-3 sm:mb-4">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                To be the most trusted and respected plumbing service provider in the region, known for our unwavering commitment to quality, innovation, and customer satisfaction. We envision a future where every home and business has access to reliable, efficient plumbing solutions.
              </p>
            </motion.div>

            <motion.div
              className="bg-navy rounded-xl sm:rounded-2xl p-6 sm:p-8 lg:p-10"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 bg-primary/20 rounded-lg sm:rounded-xl flex items-center justify-center mb-4 sm:mb-6">
                <svg className="w-6 h-6 sm:w-7 sm:h-7 text-primary" viewBox="0 0 24 24" fill="none">
                  <path d="M13 10V3L4 14h7v7l9-11h-7z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4">Our Mission</h3>
              <p className="text-white/70 leading-relaxed text-sm sm:text-base">
                To deliver exceptional plumbing services that exceed customer expectations through skilled craftsmanship, honest communication, and reliable service. We are committed to solving plumbing problems efficiently while building lasting relationships with our clients.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-24 bg-primary">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3 sm:mb-4">
              Ready to work with our expert team?
            </h2>
            <p className="text-white/80 text-sm sm:text-base lg:text-lg mb-6 sm:mb-8 max-w-2xl mx-auto px-4">
              Contact us today for a free consultation and see why thousands of customers trust Plumbo.
            </p>
            <Link to="/contact" className="btn-white">
              Contact Us Today
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
                <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  )
}

export default About
