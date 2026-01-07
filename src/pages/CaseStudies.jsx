import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const CaseStudies = () => {
  const projects = [
    {
      image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&q=80",
      title: "Complete Bathroom Renovation",
      description: "Full plumbing overhaul including new fixtures, piping, and water-efficient installations for a modern luxury bathroom.",
      price: "$8,500",
      duration: "5 Days",
      client: "Johnson Residence",
      category: "Residential",
      challenge: "The existing plumbing system was over 40 years old with corroded pipes and outdated fixtures.",
      solution: "Complete repipe with PEX tubing, installation of water-saving fixtures, and modern drainage system.",
      results: "30% reduction in water usage, improved water pressure, and a stunning modern bathroom."
    },
    {
      image: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=800&q=80",
      title: "Commercial Kitchen Installation",
      description: "Industrial-grade plumbing installation for a restaurant kitchen with grease trap system and compliance features.",
      price: "$24,000",
      duration: "2 Weeks",
      client: "Marina Bay Restaurant",
      category: "Commercial",
      challenge: "New restaurant buildout requiring complex commercial plumbing with health code compliance.",
      solution: "Custom grease trap installation, commercial-grade fixtures, and dedicated hot water system.",
      results: "Passed all health inspections, efficient kitchen operations, and minimal maintenance needs."
    },
    {
      image: "https://images.unsplash.com/photo-1613685044678-0a9ae422cf5a?w=800&q=80",
      title: "Emergency Pipe Repair",
      description: "24-hour emergency response to burst pipe, preventing water damage and restoring service quickly.",
      price: "$1,200",
      duration: "Same Day",
      client: "Williams Family",
      category: "Emergency",
      challenge: "Burst pipe in basement causing flooding at 2 AM with risk of significant water damage.",
      solution: "Rapid response, water extraction, pipe replacement, and preventive measures installation.",
      results: "Minimal water damage, fully restored service within 4 hours of initial call."
    },
    {
      image: "https://images.unsplash.com/photo-1581092921461-39b0f4e79c24?w=800&q=80",
      title: "Whole House Repiping",
      description: "Complete replacement of aging galvanized pipes with modern copper piping throughout the home.",
      price: "$12,500",
      duration: "4 Days",
      client: "Thompson Estate",
      category: "Residential",
      challenge: "50-year-old galvanized pipes with severe corrosion causing low water pressure and discoloration.",
      solution: "Full house repipe with Type L copper, new shut-off valves, and water pressure regulator.",
      results: "Crystal clear water, excellent pressure, and peace of mind for decades to come."
    },
    {
      image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800&q=80",
      title: "Sewer Line Replacement",
      description: "Trenchless sewer line replacement to address tree root intrusion without destroying the landscaping.",
      price: "$7,800",
      duration: "2 Days",
      client: "Park View Apartments",
      category: "Commercial",
      challenge: "Severe tree root intrusion in main sewer line causing frequent backups.",
      solution: "Pipe bursting method to replace entire sewer line without excavation.",
      results: "Zero landscape damage, improved flow capacity, and no more backup issues."
    },
    {
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
      title: "Water Heater Installation",
      description: "Upgrade from traditional tank to high-efficiency tankless water heater system.",
      price: "$3,200",
      duration: "1 Day",
      client: "Green Family Home",
      category: "Residential",
      challenge: "Old 40-gallon tank heater unable to meet family's hot water demands.",
      solution: "Installed Rinnai RU199iN tankless unit with dedicated gas line upgrade.",
      results: "Unlimited hot water, 40% energy savings, and reclaimed storage space."
    }
  ]

  const categories = ["All", "Residential", "Commercial", "Emergency"]

  return (
    <>
      {/* Page Header */}
      <section className="bg-navy pt-32 pb-20">
        <div className="max-w-[1400px] mx-auto px-6">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-subtitle">Case Studies</span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Our Recent Projects
            </h1>
            <p className="text-white/70 text-lg max-w-2xl mx-auto">
              Explore our portfolio of successful plumbing projects and see the quality we bring to every job.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-[1400px] mx-auto px-6">
          {/* Category Filter */}
          <motion.div
            className="flex flex-wrap justify-center gap-4 mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {categories.map((category, index) => (
              <button
                key={index}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                  index === 0
                    ? 'bg-primary text-white'
                    : 'bg-light text-navy hover:bg-primary hover:text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </motion.div>

          {/* Projects */}
          <div className="space-y-16">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                className={`grid lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                {/* Image */}
                <div className={`relative rounded-2xl overflow-hidden ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-[400px] object-cover"
                  />
                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className="bg-primary text-white px-4 py-2 rounded-full text-sm font-semibold">
                      {project.price}
                    </span>
                    <span className="bg-white text-navy px-4 py-2 rounded-full text-sm font-semibold">
                      {project.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                  <h3 className="text-2xl md:text-3xl font-bold text-navy mb-4">{project.title}</h3>
                  <p className="text-gray-600 leading-relaxed mb-6">{project.description}</p>

                  {/* Meta Info */}
                  <div className="flex flex-wrap gap-6 mb-6 pb-6 border-b border-gray-200">
                    <div className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-primary" viewBox="0 0 24 24" fill="none">
                        <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" stroke="currentColor" strokeWidth="2"/>
                        <path d="M12 6v6l4 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                      </svg>
                      <span className="text-sm text-gray-600"><strong>Duration:</strong> {project.duration}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-primary" viewBox="0 0 24 24" fill="none">
                        <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      <span className="text-sm text-gray-600"><strong>Client:</strong> {project.client}</span>
                    </div>
                  </div>

                  {/* Challenge & Solution */}
                  <div className="space-y-4 mb-6">
                    <div>
                      <h4 className="font-bold text-navy mb-1">The Challenge</h4>
                      <p className="text-sm text-gray-600">{project.challenge}</p>
                    </div>
                    <div>
                      <h4 className="font-bold text-navy mb-1">Our Solution</h4>
                      <p className="text-sm text-gray-600">{project.solution}</p>
                    </div>
                    <div>
                      <h4 className="font-bold text-navy mb-1">Results</h4>
                      <p className="text-sm text-gray-600">{project.results}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-light">
        <div className="max-w-[1400px] mx-auto px-6">
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {[
              { number: "15,000+", label: "Projects Completed" },
              { number: "$2M+", label: "Customer Savings" },
              { number: "98%", label: "Success Rate" },
              { number: "500+", label: "5-Star Reviews" }
            ].map((stat, index) => (
              <div key={index}>
                <span className="text-4xl md:text-5xl font-bold text-primary">{stat.number}</span>
                <p className="text-gray-600 mt-2">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-primary">
        <div className="max-w-[1400px] mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to start your project?
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
              Let us help you with your next plumbing project. Contact us for a free consultation and estimate.
            </p>
            <Link to="/contact" className="btn-white">
              Get Your Free Estimate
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

export default CaseStudies
