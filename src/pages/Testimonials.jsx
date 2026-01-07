import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'

const Testimonials = () => {
  const [activeFilter, setActiveFilter] = useState('All')

  const testimonials = [
    {
      quote: "Plumbo saved us during a midnight emergency. Their team arrived within 30 minutes and fixed our burst pipe professionally. Absolutely recommend their services!",
      name: "Sarah Mitchell",
      location: "Downtown District",
      avatar: "https://i.pravatar.cc/150?img=1",
      rating: 5,
      service: "Emergency",
      date: "December 2024"
    },
    {
      quote: "We hired Plumbo for our complete home renovation. Their attention to detail and clean workmanship exceeded our expectations. Fair pricing too!",
      name: "Michael Chen",
      location: "Riverside Area",
      avatar: "https://i.pravatar.cc/150?img=3",
      rating: 5,
      service: "Renovation",
      date: "November 2024"
    },
    {
      quote: "Professional, punctual, and incredibly skilled. They diagnosed a complex leak issue that other plumbers missed. Truly experts in their field.",
      name: "Emily Rodriguez",
      location: "Harbor View",
      avatar: "https://i.pravatar.cc/150?img=5",
      rating: 5,
      service: "Leak Detection",
      date: "November 2024"
    },
    {
      quote: "The team at Plumbo transformed our outdated bathroom into a modern sanctuary. Their design suggestions were invaluable. Highly recommended!",
      name: "David Thompson",
      location: "Oak Hills",
      avatar: "https://i.pravatar.cc/150?img=8",
      rating: 5,
      service: "Renovation",
      date: "October 2024"
    },
    {
      quote: "Quick response, fair pricing, and excellent communication throughout the project. They replaced our entire water heater system in just one day.",
      name: "Jennifer Adams",
      location: "Maple Grove",
      avatar: "https://i.pravatar.cc/150?img=9",
      rating: 5,
      service: "Water Heater",
      date: "October 2024"
    },
    {
      quote: "Had a major sewer line issue and Plumbo used trenchless technology to fix it without destroying my yard. Incredible work and saved us thousands!",
      name: "Robert Wilson",
      location: "Cedar Park",
      avatar: "https://i.pravatar.cc/150?img=11",
      rating: 5,
      service: "Sewer Repair",
      date: "September 2024"
    },
    {
      quote: "I've used Plumbo for three different projects now. They're my go-to plumbers. Always reliable, always professional, always fair.",
      name: "Amanda Foster",
      location: "Sunset Valley",
      avatar: "https://i.pravatar.cc/150?img=16",
      rating: 5,
      service: "General Plumbing",
      date: "September 2024"
    },
    {
      quote: "Our restaurant needed a complete kitchen plumbing overhaul. Plumbo handled everything perfectly and we passed inspection on the first try!",
      name: "Carlos Martinez",
      location: "Business District",
      avatar: "https://i.pravatar.cc/150?img=12",
      rating: 5,
      service: "Commercial",
      date: "August 2024"
    },
    {
      quote: "They installed a tankless water heater and the difference is amazing. Endless hot water and lower energy bills. Wish I'd done this sooner!",
      name: "Lisa Park",
      location: "Hillcrest",
      avatar: "https://i.pravatar.cc/150?img=20",
      rating: 5,
      service: "Water Heater",
      date: "August 2024"
    }
  ]

  const filters = ['All', 'Emergency', 'Renovation', 'Water Heater', 'Commercial']

  const filteredTestimonials = activeFilter === 'All'
    ? testimonials
    : testimonials.filter(t => t.service === activeFilter)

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
            <span className="section-subtitle">Testimonials</span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              What Our Clients Say
            </h1>
            <p className="text-white/70 text-lg max-w-2xl mx-auto">
              Don't just take our word for it. Here's what our satisfied customers have to say about their experience with Plumbo.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="py-12 bg-primary">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { number: "4.9", label: "Average Rating" },
              { number: "3,500+", label: "Happy Customers" },
              { number: "500+", label: "5-Star Reviews" },
              { number: "98%", label: "Would Recommend" }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <span className="text-3xl md:text-4xl font-bold text-white">{stat.number}</span>
                <p className="text-white/80 text-sm mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-[1400px] mx-auto px-6">
          {/* Filters */}
          <motion.div
            className="flex flex-wrap justify-center gap-3 mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {filters.map((filter, index) => (
              <button
                key={index}
                onClick={() => setActiveFilter(filter)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                  activeFilter === filter
                    ? 'bg-primary text-white'
                    : 'bg-light text-navy hover:bg-primary hover:text-white'
                }`}
              >
                {filter}
              </button>
            ))}
          </motion.div>

          {/* Testimonials */}
          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            layout
          >
            <AnimatePresence mode="popLayout">
              {filteredTestimonials.map((testimonial, index) => (
                <motion.div
                  key={testimonial.name}
                  className="bg-light rounded-2xl p-8 relative"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  layout
                >
                  {/* Quote Icon */}
                  <div className="absolute -top-4 left-8 w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
                    </svg>
                  </div>

                  {/* Rating */}
                  <div className="flex gap-1 mb-4 mt-2">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <svg key={i} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                      </svg>
                    ))}
                  </div>

                  {/* Quote */}
                  <p className="text-gray-700 leading-relaxed mb-6">
                    "{testimonial.quote}"
                  </p>

                  {/* Author */}
                  <div className="flex items-center gap-4">
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="w-14 h-14 rounded-full object-cover"
                    />
                    <div>
                      <h4 className="font-bold text-navy">{testimonial.name}</h4>
                      <p className="text-sm text-gray-500">{testimonial.location}</p>
                    </div>
                  </div>

                  {/* Service Tag */}
                  <div className="absolute top-8 right-8">
                    <span className="text-xs font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
                      {testimonial.service}
                    </span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Video Testimonial Section */}
      <section className="py-24 bg-light">
        <div className="max-w-[1400px] mx-auto px-6">
          <motion.div
            className="text-center max-w-2xl mx-auto mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-subtitle">Featured Review</span>
            <h2 className="section-title text-navy mb-4">
              Hear from our customers
            </h2>
          </motion.div>

          <motion.div
            className="relative max-w-4xl mx-auto rounded-2xl overflow-hidden shadow-2xl"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <img
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=1200&q=80"
              alt="Video testimonial"
              className="w-full h-[400px] object-cover"
            />
            <div className="absolute inset-0 bg-navy/60 flex items-center justify-center">
              <button className="w-20 h-20 bg-primary rounded-full flex items-center justify-center hover:scale-110 transition-transform">
                <svg className="w-8 h-8 text-white ml-1" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5v14l11-7z"/>
                </svg>
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-navy">
        <div className="max-w-[1400px] mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to experience our service?
            </h2>
            <p className="text-white/70 text-lg mb-8 max-w-2xl mx-auto">
              Join thousands of satisfied customers. Contact us today for quality plumbing service.
            </p>
            <Link to="/contact" className="btn-primary">
              Get Started Today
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

export default Testimonials
