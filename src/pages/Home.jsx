import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useState } from 'react'

const Home = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0)

  const services = [
    {
      title: "Gas Line Installation",
      description: "Professional gas line installation and repair services with safety-first approach.",
      image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=600&q=80"
    },
    {
      title: "Leak Detection",
      description: "Advanced leak detection using state-of-the-art equipment to locate hidden leaks.",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80"
    },
    {
      title: "Sewer Line Repair",
      description: "Complete sewer line solutions using trenchless technology for faster results.",
      image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=600&q=80"
    }
  ]

  const whyChooseUs = [
    {
      title: "24/7 Emergency Support",
      description: "Round-the-clock availability for urgent plumbing issues.",
      image: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=400&q=80"
    },
    {
      title: "High-Quality Workmanship",
      description: "Every job completed to the highest standards using premium materials.",
      image: "https://images.unsplash.com/photo-1581092921461-39b0f4e79c24?w=400&q=80"
    },
    {
      title: "Client Satisfaction",
      description: "Your satisfaction is our priority with 100% guarantee.",
      image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=400&q=80"
    },
    {
      title: "Experienced Technicians",
      description: "Licensed plumbers with years of expertise on every project.",
      image: "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=400&q=80"
    }
  ]

  const caseStudies = [
    {
      image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&q=80",
      title: "Complete Bathroom Renovation",
      description: "Full plumbing overhaul including new fixtures and water-efficient installations.",
      price: "$8,500",
      duration: "5 Days",
      client: "Johnson Residence"
    },
    {
      image: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=800&q=80",
      title: "Commercial Kitchen Installation",
      description: "Industrial-grade plumbing for a restaurant kitchen with grease trap system.",
      price: "$24,000",
      duration: "2 Weeks",
      client: "Marina Bay Restaurant"
    },
    {
      image: "https://images.unsplash.com/photo-1613685044678-0a9ae422cf5a?w=800&q=80",
      title: "Emergency Pipe Repair",
      description: "24-hour emergency response to burst pipe, preventing water damage.",
      price: "$1,200",
      duration: "Same Day",
      client: "Williams Family"
    }
  ]

  const testimonials = [
    {
      quote: "Plumbo saved us during a midnight emergency. Their team arrived within 30 minutes and fixed our burst pipe professionally. Absolutely recommend!",
      name: "Sarah Mitchell",
      location: "Downtown District",
      avatar: "https://i.pravatar.cc/150?img=1"
    },
    {
      quote: "We hired Plumbo for our complete home renovation. Their attention to detail and clean workmanship exceeded our expectations.",
      name: "Michael Chen",
      location: "Riverside Area",
      avatar: "https://i.pravatar.cc/150?img=3"
    },
    {
      quote: "Professional, punctual, and incredibly skilled. They diagnosed a complex leak issue that other plumbers missed.",
      name: "Emily Rodriguez",
      location: "Harbor View",
      avatar: "https://i.pravatar.cc/150?img=5"
    }
  ]

  const faqs = [
    {
      question: "How do I book a plumbing service?",
      answer: "You can book through our website, call us directly, or use our mobile app. We offer same-day appointments for emergencies."
    },
    {
      question: "Do you offer emergency services?",
      answer: "Yes! We provide 24/7 emergency plumbing services. Call our emergency hotline anytime for immediate assistance."
    },
    {
      question: "What are your pricing rates?",
      answer: "We offer transparent, upfront pricing with no hidden fees. Get a free estimate before any work begins."
    },
    {
      question: "Are your plumbers licensed and insured?",
      answer: "All our plumbers are fully licensed, bonded, and insured for your peace of mind and protection."
    }
  ]

  const [openFaq, setOpenFaq] = useState(null)

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen bg-light pt-24 pb-12 lg:pb-0 overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
            {/* Left Content */}
            <div className="pt-4 sm:pt-8 lg:pt-16">
              <motion.h1
                className="text-4xl sm:text-5xl md:text-6xl lg:text-[80px] font-bold leading-[1.05] mb-6 sm:mb-8"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <span className="text-navy">Reliable</span>
                <br />
                <span className="flex items-center gap-2 sm:gap-4">
                  <span className="w-10 h-10 sm:w-14 sm:h-14 bg-light border-2 border-gray-200 rounded-xl sm:rounded-2xl flex items-center justify-center flex-shrink-0">
                    <motion.svg
                      className="w-5 h-5 sm:w-8 sm:h-8 text-primary"
                      viewBox="0 0 24 24"
                      fill="none"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                    >
                      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </motion.svg>
                  </span>
                  <span className="text-primary">plumbing</span>
                </span>
                <span className="text-navy">anytime</span>
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <Link to="/services" className="inline-flex items-center gap-2 sm:gap-3 bg-primary text-white px-4 sm:px-6 py-3 sm:py-4 rounded-xl font-semibold hover:bg-primary-hover transition-all group text-sm sm:text-base">
                  <span className="w-8 h-8 sm:w-10 sm:h-10 bg-navy rounded-lg flex items-center justify-center">
                    <motion.svg
                      className="w-5 h-5"
                      viewBox="0 0 24 24"
                      fill="none"
                      animate={{ x: [0, 4, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                    >
                      <path d="M13 5l7 7-7 7M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </motion.svg>
                  </span>
                  Book A Service
                </Link>
              </motion.div>

              {/* Bottom Left Image */}
              <motion.div
                className="mt-8 sm:mt-12 rounded-2xl sm:rounded-3xl overflow-hidden hidden sm:block"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                <img
                  src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80"
                  alt="Kitchen plumbing"
                  className="w-full h-[200px] sm:h-[280px] object-cover"
                />
              </motion.div>
            </div>

            {/* Right Content */}
            <motion.div
              className="relative mt-4 lg:mt-28"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              {/* Main Hero Image */}
              <div className="rounded-2xl sm:rounded-3xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=800&q=80"
                  alt="Professional plumber at work"
                  className="w-full h-[350px] sm:h-[450px] lg:h-[650px] object-cover"
                />
              </div>

              {/* Floating Card */}
              <motion.div
                className="absolute -bottom-4 sm:-bottom-6 left-2 right-2 sm:left-4 sm:right-4 bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-xl"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                {/* Stars */}
                <div className="flex items-center gap-1 mb-2 sm:mb-3">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-4 h-4 sm:w-5 sm:h-5 text-primary fill-current" viewBox="0 0 20 20">
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                    </svg>
                  ))}
                </div>

                {/* Text */}
                <p className="text-gray-700 text-xs sm:text-sm mb-3 sm:mb-4">
                  Reliable plumbing services for every home and business build instant trust.
                </p>

                {/* Bottom Row */}
                <div className="flex items-center justify-between">
                  {/* Avatars */}
                  <div className="flex -space-x-2">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 border-white overflow-hidden">
                        <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="Customer" className="w-full h-full object-cover"/>
                      </div>
                    ))}
                  </div>

                  {/* Award Badge */}
                  <div className="flex items-center gap-2">
                    <div className="text-right hidden sm:block">
                      <p className="text-xs text-gray-500 uppercase tracking-wide">Hyper</p>
                      <p className="text-sm font-bold text-navy">BEST</p>
                      <p className="text-[10px] text-gray-400">AWARD WINNING</p>
                    </div>
                    <svg className="w-6 h-6 sm:w-8 sm:h-8 text-primary" viewBox="0 0 24 24" fill="none">
                      <path d="M12 15l-3.804 2.291 1.017-4.357-3.39-2.88 4.427-.376L12 5.5l1.75 4.178 4.427.376-3.39 2.88 1.017 4.357L12 15z" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.1"/>
                      <path d="M8 21l1-4M16 21l-1-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 sm:py-24 bg-white border-t border-gray-100">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            {/* Image */}
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden">
                <img
                  src="https://framerusercontent.com/images/UBMfxyelcdzfqQlTPAcOVShDRwE.png?width=2000&height=1416"
                  alt="Plumber at work"
                  className="w-full h-[300px] sm:h-[400px] lg:h-[550px] object-cover"
                />
              </div>
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-navy mb-4 sm:mb-6 leading-tight">
                We're a team of certified plumbing experts delivering trusted service.
              </h2>
              <p className="text-gray-500 leading-relaxed mb-6 sm:mb-8 text-sm sm:text-base">
                From emergency leaks to complete installations, we provide fast, reliable, and affordable plumbing services for both homes and businesses.
              </p>

              {/* Checklist */}
              <ul className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
                {["All our plumbers are fully certified.", "Plumbing that saves water and energy."].map((item, index) => (
                  <motion.li
                    key={index}
                    className="flex items-center gap-3"
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  >
                    <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                      <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none">
                        <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <span className="text-navy font-semibold">{item}</span>
                  </motion.li>
                ))}
              </ul>

              {/* Buttons Row */}
              <div className="flex flex-col sm:flex-row flex-wrap items-start sm:items-center gap-4 mb-8 sm:mb-12">
                <Link to="/about" className="inline-flex items-center gap-2 bg-primary text-white px-5 sm:px-6 py-3 sm:py-4 rounded-xl font-semibold hover:bg-primary-hover transition-all text-sm sm:text-base">
                  <span className="w-7 h-7 sm:w-8 sm:h-8 bg-white/20 rounded-lg flex items-center justify-center">
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none">
                      <path d="M13 5l7 7-7 7M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </span>
                  About Us
                </Link>

                {/* Phone */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-gray-200 flex items-center justify-center">
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 text-primary" viewBox="0 0 24 24" fill="none">
                      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <div>
                    <p className="text-navy font-bold text-sm sm:text-base">+1 (305) 123-4567</p>
                    <p className="text-gray-400 text-xs sm:text-sm">24/7 Emergency Service</p>
                  </div>
                </div>
              </div>

              {/* Divider */}
              <div className="border-t border-gray-200 pt-6 sm:pt-8">
                {/* Stats */}
                <div className="flex gap-8 sm:gap-12 lg:gap-16">
                  <div>
                    <p className="text-3xl sm:text-4xl lg:text-5xl font-bold text-navy">15<span className="text-primary">+</span></p>
                    <p className="text-gray-500 mt-1 text-xs sm:text-sm lg:text-base">Years of experience</p>
                  </div>
                  <div>
                    <p className="text-3xl sm:text-4xl lg:text-5xl font-bold text-navy">500<span className="text-primary">+</span></p>
                    <p className="text-gray-500 mt-1 text-xs sm:text-sm lg:text-base">Jobs successfully completed</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Expertise / Services Section - Modern Design */}
      <section className="py-16 sm:py-24 bg-light overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          {/* Section Header */}
          <motion.div
            className="text-center mb-10 sm:mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-white border border-gray-200 rounded-full px-4 sm:px-5 py-2 sm:py-2.5 mb-4 sm:mb-6 shadow-sm">
              <div className="w-5 h-5 sm:w-6 sm:h-6 bg-primary rounded-full flex items-center justify-center">
                <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-white" viewBox="0 0 24 24" fill="none">
                  <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <span className="text-navy font-semibold text-xs sm:text-sm">Our Expertise</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-navy leading-tight mb-4 sm:mb-5">
              Expert plumbing solutions<br className="hidden md:block" /> for every need
            </h2>
            <p className="text-gray-500 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto px-4">
              From emergency repairs to complete installations, we deliver professional plumbing services with guaranteed satisfaction.
            </p>
          </motion.div>

          {/* Services Grid - Modern Cards */}
          <div className="grid sm:grid-cols-2 gap-4 sm:gap-6 mb-8 sm:mb-12">
            {/* Card 1 - Gas Line Installation (Large) */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <Link
                to="/services"
                className="group relative block h-[280px] sm:h-[350px] lg:h-[400px] rounded-2xl sm:rounded-3xl overflow-hidden"
              >
                <img
                  src="https://framerusercontent.com/images/AkbogL87qt0slI3zKTX0wbGFw.jpeg"
                  alt="Gas Line Installation"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/40 to-transparent" />

                {/* Icon Badge */}
                <div className="absolute top-4 left-4 sm:top-6 sm:left-6 w-10 h-10 sm:w-14 sm:h-14 bg-white/20 backdrop-blur-sm rounded-xl sm:rounded-2xl flex items-center justify-center border border-white/30">
                  <img
                    src="https://framerusercontent.com/images/Huk9szmr9Dof8mC0O26aSWqluM.svg"
                    alt=""
                    className="w-5 h-5 sm:w-8 sm:h-8"
                  />
                </div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 lg:p-8">
                  <div className="flex items-end justify-between gap-3">
                    <div>
                      <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-white mb-1 sm:mb-2 group-hover:text-primary transition-colors">
                        Gas Line Installation
                      </h3>
                      <p className="text-white/80 leading-relaxed max-w-sm text-xs sm:text-sm lg:text-base hidden sm:block">
                        Professional gas line services with safety-first approach for residential and commercial properties.
                      </p>
                    </div>
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary rounded-lg sm:rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-white group-hover:text-primary transition-all">
                      <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white group-hover:text-primary transition-colors" viewBox="0 0 24 24" fill="none">
                        <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>

            {/* Card 2 - Leak Detection (Large) */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <Link
                to="/services"
                className="group relative block h-[280px] sm:h-[350px] lg:h-[400px] rounded-2xl sm:rounded-3xl overflow-hidden"
              >
                <img
                  src="https://framerusercontent.com/images/U35QjardjjlIjYCBTRFxTuE.png"
                  alt="Leak Detection"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/40 to-transparent" />

                {/* Icon Badge */}
                <div className="absolute top-4 left-4 sm:top-6 sm:left-6 w-10 h-10 sm:w-14 sm:h-14 bg-white/20 backdrop-blur-sm rounded-xl sm:rounded-2xl flex items-center justify-center border border-white/30">
                  <img
                    src="https://framerusercontent.com/images/OhtkdJguADnQ9eZXGDPJkPPP7TY.svg"
                    alt=""
                    className="w-5 h-5 sm:w-8 sm:h-8"
                  />
                </div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 lg:p-8">
                  <div className="flex items-end justify-between gap-3">
                    <div>
                      <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-white mb-1 sm:mb-2 group-hover:text-primary transition-colors">
                        Leak Detection & Repair
                      </h3>
                      <p className="text-white/80 leading-relaxed max-w-sm text-xs sm:text-sm lg:text-base hidden sm:block">
                        Advanced technology to locate and fix hidden leaks before they cause major damage.
                      </p>
                    </div>
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary rounded-lg sm:rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-white group-hover:text-primary transition-all">
                      <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white group-hover:text-primary transition-colors" viewBox="0 0 24 24" fill="none">
                        <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>

            {/* Card 3 - Sewer Line Repair */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Link
                to="/services"
                className="group relative block h-[280px] sm:h-[350px] lg:h-[400px] rounded-2xl sm:rounded-3xl overflow-hidden"
              >
                <img
                  src="https://framerusercontent.com/images/Keh2sincVF1EaLXiS0gF8K6aVd0.png"
                  alt="Sewer Line Repair"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/40 to-transparent" />

                {/* Icon Badge */}
                <div className="absolute top-4 left-4 sm:top-6 sm:left-6 w-10 h-10 sm:w-14 sm:h-14 bg-white/20 backdrop-blur-sm rounded-xl sm:rounded-2xl flex items-center justify-center border border-white/30">
                  <img
                    src="https://framerusercontent.com/images/TXTIp7kRsEaj93PDQIGCGFjGQvY.svg"
                    alt=""
                    className="w-5 h-5 sm:w-8 sm:h-8"
                  />
                </div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 lg:p-8">
                  <div className="flex items-end justify-between gap-3">
                    <div>
                      <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-white mb-1 sm:mb-2 group-hover:text-primary transition-colors">
                        Sewer Line Repair
                      </h3>
                      <p className="text-white/80 leading-relaxed max-w-sm text-xs sm:text-sm lg:text-base hidden sm:block">
                        Trenchless sewer solutions to fix blockages and damage without destroying your landscape.
                      </p>
                    </div>
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary rounded-lg sm:rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-white group-hover:text-primary transition-all">
                      <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white group-hover:text-primary transition-colors" viewBox="0 0 24 24" fill="none">
                        <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>

            {/* Card 4 - Drain Cleaning */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <Link
                to="/services"
                className="group relative block h-[280px] sm:h-[350px] lg:h-[400px] rounded-2xl sm:rounded-3xl overflow-hidden"
              >
                <img
                  src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&q=80"
                  alt="Drain Cleaning"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/40 to-transparent" />

                {/* Icon Badge */}
                <div className="absolute top-4 left-4 sm:top-6 sm:left-6 w-10 h-10 sm:w-14 sm:h-14 bg-white/20 backdrop-blur-sm rounded-xl sm:rounded-2xl flex items-center justify-center border border-white/30">
                  <svg className="w-5 h-5 sm:w-8 sm:h-8 text-white" viewBox="0 0 24 24" fill="none">
                    <path d="M12 2v6m0 0l3-3m-3 3L9 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M12 22c4.418 0 8-3.582 8-8 0-2.21-1.79-4-4-4H8c-2.21 0-4 1.79-4 4 0 4.418 3.582 8 8 8z" stroke="currentColor" strokeWidth="2"/>
                  </svg>
                </div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 lg:p-8">
                  <div className="flex items-end justify-between gap-3">
                    <div>
                      <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-white mb-1 sm:mb-2 group-hover:text-primary transition-colors">
                        Drain Cleaning
                      </h3>
                      <p className="text-white/80 leading-relaxed max-w-sm text-xs sm:text-sm lg:text-base hidden sm:block">
                        Professional drain cleaning to clear stubborn blockages and restore optimal water flow.
                      </p>
                    </div>
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary rounded-lg sm:rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-white group-hover:text-primary transition-all">
                      <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white group-hover:text-primary transition-colors" viewBox="0 0 24 24" fill="none">
                        <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          </div>

          {/* CTA Button */}
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Link
              to="/services"
              className="inline-flex items-center gap-3 bg-primary text-white pl-5 pr-7 py-4 rounded-xl font-semibold hover:bg-primary-hover transition-all group shadow-lg shadow-primary/25"
            >
              <div className="w-10 h-10 bg-navy rounded-lg flex items-center justify-center">
                <motion.svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  animate={{ x: [0, 4, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                >
                  <path d="M13 5l7 7-7 7M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </motion.svg>
              </div>
              View All Services
            </Link>
          </motion.div>
        </div>
      </section>


      {/* Why Choose Us Section */}
      <section className="py-16 sm:py-24 bg-white border-t border-gray-100">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          {/* Header */}
          <motion.div
            className="text-center mb-10 sm:mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-white border border-gray-200 rounded-md px-3 sm:px-4 py-2 mb-4 sm:mb-6">
              <div className="w-5 h-5 sm:w-6 sm:h-6 bg-primary rounded flex items-center justify-center">
                <svg className="w-3 h-3 sm:w-4 sm:h-4 text-white" viewBox="0 0 18 14" fill="currentColor">
                  <path d="M6 11.17L1.83 7 .41 8.41 6 14l12-12-1.41-1.41z"/>
                </svg>
              </div>
              <span className="text-navy font-medium text-sm sm:text-base">Why Choose Us?</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-navy leading-tight">
              Our plumbing work<br />reflects experience
            </h2>
          </motion.div>

          {/* Bento Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
            {/* Left Column */}
            <div className="flex flex-col gap-4 sm:gap-6">
              {/* Card 1 - 24/7 Emergency Support */}
              <motion.div
                className="relative rounded-2xl sm:rounded-3xl overflow-hidden h-[220px] sm:h-[280px]"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <img
                  src="https://framerusercontent.com/images/iEybyoWPf4gaaowxqtrXveZM.png"
                  alt="24/7 Emergency support"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 p-4 sm:p-6 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-white mb-1">24/7 Emergency support</h3>
                    <p className="text-white/80 text-xs sm:text-sm">Fast response whenever you need us.</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 bg-primary rounded-full flex items-center justify-center">
                      <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" viewBox="0 0 24 24" fill="none">
                        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <div>
                      <a href="tel:+13051234567" className="text-white font-bold hover:underline text-sm sm:text-base">+1 (305) 123-4567</a>
                      <p className="text-white/70 text-xs sm:text-sm">24/7 Emergency Service</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Bottom Row - Two Cards */}
              <div className="grid grid-cols-2 gap-4 sm:gap-6">
                {/* Card 2 - High-quality workmanship */}
                <motion.div
                  className="relative rounded-2xl sm:rounded-3xl overflow-hidden h-[200px] sm:h-[280px] bg-primary p-4 sm:p-6 flex flex-col justify-between"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                >
                  {/* Plumber Badge */}
                  <div className="relative">
                    <img
                      src="https://framerusercontent.com/images/kCcVTwbMFyKcDqaBhyN8cKnY.svg"
                      alt="Plumber badge"
                      className="w-16 h-16 sm:w-24 sm:h-24 opacity-30"
                    />
                    <img
                      src="https://framerusercontent.com/images/q4hy3fjoA8xIF1G1cRRzO091JPw.svg"
                      alt="Quality icon"
                      className="absolute top-0 left-0 w-16 h-16 sm:w-24 sm:h-24"
                    />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-xl font-bold text-white">High-quality<br />workmanship</h3>
                  </div>
                </motion.div>

                {/* Card 3 - Client Satisfaction */}
                <motion.div
                  className="relative rounded-2xl sm:rounded-3xl overflow-hidden h-[200px] sm:h-[280px] bg-navy p-4 sm:p-6 flex flex-col justify-between"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  {/* Avatars */}
                  <div className="flex -space-x-2">
                    <img src="https://framerusercontent.com/images/aLQu7Ruij81PtpnKw3VLbCNiBI.png" alt="Customer" className="w-8 h-8 sm:w-12 sm:h-12 rounded-full border-2 border-navy object-cover"/>
                    <img src="https://framerusercontent.com/images/UZAZXdLJIukm9yhnuBVaMoBnRUw.png" alt="Customer" className="w-8 h-8 sm:w-12 sm:h-12 rounded-full border-2 border-navy object-cover"/>
                    <img src="https://framerusercontent.com/images/7dkZxDm0NiLEci8rNT8KV52Js.png" alt="Customer" className="w-8 h-8 sm:w-12 sm:h-12 rounded-full border-2 border-navy object-cover"/>
                    <img src="https://framerusercontent.com/images/IDUqLmPrg67ku5hNtyV1DpK4oTQ.png" alt="Customer" className="w-8 h-8 sm:w-12 sm:h-12 rounded-full border-2 border-navy object-cover hidden sm:block"/>
                    <img src="https://framerusercontent.com/images/2PE6k4wCscOHk1X9ryZeGmsmug.png" alt="Customer" className="w-8 h-8 sm:w-12 sm:h-12 rounded-full border-2 border-navy object-cover hidden sm:block"/>
                  </div>
                  {/* Dots pattern */}
                  <div className="absolute top-16 sm:top-20 left-0 right-0 px-4 sm:px-6 hidden sm:block">
                    <div className="grid grid-cols-9 gap-2">
                      {[...Array(81)].map((_, i) => (
                        <div key={i} className="w-1 h-1 rounded-full bg-white/20"></div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-base sm:text-xl font-bold text-white">Client satisfaction<br />guaranteed</h3>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Right Column - Experienced Technicians (Full Height) */}
            <motion.div
              className="relative rounded-2xl sm:rounded-3xl overflow-hidden h-[350px] sm:h-[400px] lg:h-[580px]"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <img
                src="https://framerusercontent.com/images/Gi9Q1gSIMY5MxzNvw7Ltr2z0T0Y.png"
                alt="Experienced technicians"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>

              {/* Floating Polaroid Images Carousel - Continuous Slide */}
              <div className="absolute top-1/4 left-0 right-0 overflow-hidden">
                <motion.div
                  className="flex gap-6"
                  animate={{
                    x: [0, -1200]
                  }}
                  transition={{
                    x: {
                      duration: 20,
                      repeat: Infinity,
                      ease: "linear"
                    }
                  }}
                >
                  {/* First set of images */}
                  <div
                    className="w-[130px] h-[160px] bg-white p-2 rounded-lg shadow-xl flex-shrink-0"
                    style={{ transform: 'rotate(-8deg)' }}
                  >
                    <img src="https://framerusercontent.com/images/74dbI0nnsKL2CKEu8iFNi8WSxw.png" alt="Work" className="w-full h-full object-cover rounded"/>
                  </div>
                  <div
                    className="w-[130px] h-[160px] bg-white p-2 rounded-lg shadow-xl flex-shrink-0 mt-8"
                    style={{ transform: 'rotate(6deg)' }}
                  >
                    <img src="https://framerusercontent.com/images/czITfaAwsjXw4C6XzvRnoV0Q.png" alt="Work" className="w-full h-full object-cover rounded"/>
                  </div>
                  <div
                    className="w-[130px] h-[160px] bg-white p-2 rounded-lg shadow-xl flex-shrink-0"
                    style={{ transform: 'rotate(-5deg)' }}
                  >
                    <img src="https://framerusercontent.com/images/Y29POkMsKeePdFRHo9GFk75eXpE.png" alt="Work" className="w-full h-full object-cover rounded"/>
                  </div>
                  <div
                    className="w-[130px] h-[160px] bg-white p-2 rounded-lg shadow-xl flex-shrink-0 mt-6"
                    style={{ transform: 'rotate(10deg)' }}
                  >
                    <img src="https://framerusercontent.com/images/Uu6q62Q01wh1VXPwpH5EwdNWGXE.png" alt="Work" className="w-full h-full object-cover rounded"/>
                  </div>
                  <div
                    className="w-[130px] h-[160px] bg-white p-2 rounded-lg shadow-xl flex-shrink-0"
                    style={{ transform: 'rotate(-12deg)' }}
                  >
                    <img src="https://images.unsplash.com/photo-1581092921461-39b0f4e79c24?w=300&q=80" alt="Work" className="w-full h-full object-cover rounded"/>
                  </div>
                  <div
                    className="w-[130px] h-[160px] bg-white p-2 rounded-lg shadow-xl flex-shrink-0 mt-4"
                    style={{ transform: 'rotate(8deg)' }}
                  >
                    <img src="https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=300&q=80" alt="Work" className="w-full h-full object-cover rounded"/>
                  </div>

                  {/* Duplicate set for seamless loop */}
                  <div
                    className="w-[130px] h-[160px] bg-white p-2 rounded-lg shadow-xl flex-shrink-0"
                    style={{ transform: 'rotate(-8deg)' }}
                  >
                    <img src="https://framerusercontent.com/images/74dbI0nnsKL2CKEu8iFNi8WSxw.png" alt="Work" className="w-full h-full object-cover rounded"/>
                  </div>
                  <div
                    className="w-[130px] h-[160px] bg-white p-2 rounded-lg shadow-xl flex-shrink-0 mt-8"
                    style={{ transform: 'rotate(6deg)' }}
                  >
                    <img src="https://framerusercontent.com/images/czITfaAwsjXw4C6XzvRnoV0Q.png" alt="Work" className="w-full h-full object-cover rounded"/>
                  </div>
                  <div
                    className="w-[130px] h-[160px] bg-white p-2 rounded-lg shadow-xl flex-shrink-0"
                    style={{ transform: 'rotate(-5deg)' }}
                  >
                    <img src="https://framerusercontent.com/images/Y29POkMsKeePdFRHo9GFk75eXpE.png" alt="Work" className="w-full h-full object-cover rounded"/>
                  </div>
                  <div
                    className="w-[130px] h-[160px] bg-white p-2 rounded-lg shadow-xl flex-shrink-0 mt-6"
                    style={{ transform: 'rotate(10deg)' }}
                  >
                    <img src="https://framerusercontent.com/images/Uu6q62Q01wh1VXPwpH5EwdNWGXE.png" alt="Work" className="w-full h-full object-cover rounded"/>
                  </div>
                  <div
                    className="w-[130px] h-[160px] bg-white p-2 rounded-lg shadow-xl flex-shrink-0"
                    style={{ transform: 'rotate(-12deg)' }}
                  >
                    <img src="https://images.unsplash.com/photo-1581092921461-39b0f4e79c24?w=300&q=80" alt="Work" className="w-full h-full object-cover rounded"/>
                  </div>
                  <div
                    className="w-[130px] h-[160px] bg-white p-2 rounded-lg shadow-xl flex-shrink-0 mt-4"
                    style={{ transform: 'rotate(8deg)' }}
                  >
                    <img src="https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=300&q=80" alt="Work" className="w-full h-full object-cover rounded"/>
                  </div>
                </motion.div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-8">
                <h3 className="text-3xl font-bold text-white mb-2">Experienced technicians</h3>
                <p className="text-white/80">Skilled professionals you can rely on.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      

      {/* Testimonials Section */}
      <section className="py-16 sm:py-24 bg-light">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            {/* Left - Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="section-subtitle">Testimonials</span>
              <h2 className="section-title text-navy mb-6">
                What our clients say about us
              </h2>

              <div className="flex items-center gap-6 mb-8">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-6 h-6 text-yellow-400 fill-current" viewBox="0 0 20 20">
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                    </svg>
                  ))}
                  <span className="ml-2 text-2xl font-bold text-navy">4.9</span>
                </div>
              </div>

              <div className="bg-light rounded-2xl p-6 inline-block">
                <span className="text-3xl font-bold text-primary">3,500+</span>
                <p className="text-gray-600">Happy Customers</p>
              </div>

              {/* Navigation dots */}
              <div className="flex gap-2 mt-8">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveTestimonial(index)}
                    className={`w-3 h-3 rounded-full transition-all ${
                      activeTestimonial === index ? 'bg-primary w-8' : 'bg-gray-300'
                    }`}
                  />
                ))}
              </div>
            </motion.div>

            {/* Right - Testimonial Card */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="bg-light rounded-3xl p-8 lg:p-10">
                <div className="absolute -top-4 left-8 w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
                  </svg>
                </div>

                <p className="text-lg text-gray-700 leading-relaxed mb-8 mt-4">
                  "{testimonials[activeTestimonial].quote}"
                </p>

                <div className="flex items-center gap-4">
                  <img
                    src={testimonials[activeTestimonial].avatar}
                    alt={testimonials[activeTestimonial].name}
                    className="w-14 h-14 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-bold text-navy">{testimonials[activeTestimonial].name}</h4>
                    <p className="text-sm text-gray-500">{testimonials[activeTestimonial].location}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Appointment Section */}
      <section className="bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-0">
          <div className="grid lg:grid-cols-2">
            {/* Left Side - White Content */}
            <motion.div
              className="px-0 sm:px-6 lg:px-16 py-12 sm:py-20 lg:py-28"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[44px] font-bold text-navy leading-tight mb-8 sm:mb-12">
                Real results from every plumbing project.
              </h2>

              {/* Feature Items */}
              <div className="space-y-6 sm:space-y-8 mb-8 sm:mb-12">
                {/* Feature 1 - 24/7 Emergency Service */}
                <div className="flex gap-4 sm:gap-5">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 bg-primary rounded-xl flex items-center justify-center flex-shrink-0">
                    <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="none">
                      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-navy mb-1 sm:mb-2">24/7 Emergency Service</h3>
                    <p className="text-gray-500 leading-relaxed text-sm sm:text-base">
                      Plumbing emergencies don't wait, and neither do we. Whether it's a burst pipe, a major leak, or a backed-up sewer.
                    </p>
                  </div>
                </div>

                {/* Feature 2 - Flexible Scheduling */}
                <div className="flex gap-4 sm:gap-5">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 bg-primary rounded-xl flex items-center justify-center flex-shrink-0">
                    <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="none">
                      <rect x="3" y="4" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2"/>
                      <path d="M16 2v4M8 2v4M3 10h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                      <path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-navy mb-1 sm:mb-2">Flexible Scheduling</h3>
                    <p className="text-gray-500 leading-relaxed text-sm sm:text-base">
                      We know life is busy. That's why we offer flexible appointment times, including evenings and weekends.
                    </p>
                  </div>
                </div>
              </div>

              {/* Get In Touch Button */}
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 sm:gap-3 bg-primary text-white pl-4 sm:pl-5 pr-5 sm:pr-7 py-3 sm:py-4 rounded-xl font-semibold hover:bg-primary-hover transition-all group text-sm sm:text-base"
              >
                <div className="w-10 h-10 bg-navy rounded-lg flex items-center justify-center">
                  <motion.svg
                    className="w-5 h-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    animate={{ x: [0, 4, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <path d="M13 5l7 7-7 7M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </motion.svg>
                </div>
                Get In Touch
              </Link>
            </motion.div>

            {/* Right Side - Navy Form */}
            <motion.div
              className="bg-navy px-4 sm:px-6 lg:px-16 py-12 sm:py-20 lg:py-28 rounded-xl sm:rounded-lg my-6 sm:my-10"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <form className="space-y-5">
                {/* Row 1 - First Name & Last Name */}
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-white/70 text-sm mb-2">First Name</label>
                    <input
                      type="text"
                      placeholder="John"
                      className="w-full px-5 py-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:bg-white/15 focus:border-white/40 transition-all outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-white/70 text-sm mb-2">Last Name</label>
                    <input
                      type="text"
                      placeholder="Doe"
                      className="w-full px-5 py-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:bg-white/15 focus:border-white/40 transition-all outline-none"
                    />
                  </div>
                </div>

                {/* Row 2 - Email & Phone */}
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-white/70 text-sm mb-2">Email</label>
                    <input
                      type="email"
                      placeholder="john@example.com"
                      className="w-full px-5 py-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:bg-white/15 focus:border-white/40 transition-all outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-white/70 text-sm mb-2">Phone</label>
                    <input
                      type="tel"
                      placeholder="+1 (305) 000-0000"
                      className="w-full px-5 py-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:bg-white/15 focus:border-white/40 transition-all outline-none"
                    />
                  </div>
                </div>

                {/* Row 3 - Location & Time */}
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-white/70 text-sm mb-2">Location</label>
                    <div className="relative">
                      <select className="w-full px-5 py-4 rounded-xl bg-white/10 border border-white/20 text-white focus:bg-white/15 focus:border-white/40 transition-all outline-none appearance-none cursor-pointer">
                        <option value="" className="text-navy">Select Location</option>
                        <option value="downtown" className="text-navy">Downtown</option>
                        <option value="midtown" className="text-navy">Midtown</option>
                        <option value="uptown" className="text-navy">Uptown</option>
                        <option value="suburbs" className="text-navy">Suburbs</option>
                      </select>
                      <svg className="absolute right-5 top-1/2 -translate-y-1/2 w-5 h-5 text-white/60 pointer-events-none" viewBox="0 0 24 24" fill="none">
                        <path d="M19 9l-7 7-7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                  </div>
                  <div>
                    <label className="block text-white/70 text-sm mb-2">Time</label>
                    <div className="relative">
                      <input
                        type="time"
                        defaultValue="09:00"
                        className="w-full px-5 py-4 rounded-xl bg-white/10 border border-white/20 text-white focus:bg-white/15 focus:border-white/40 transition-all outline-none cursor-pointer [color-scheme:dark]"
                      />
                    </div>
                  </div>
                </div>

                {/* Row 4 - Service */}
                <div>
                  <label className="block text-white/70 text-sm mb-2">Service</label>
                  <div className="relative">
                    <select className="w-full px-5 py-4 rounded-xl bg-white/10 border border-white/20 text-white focus:bg-white/15 focus:border-white/40 transition-all outline-none appearance-none cursor-pointer">
                      <option value="" className="text-navy">Select Service</option>
                      <option value="emergency" className="text-navy">Emergency Repair</option>
                      <option value="leak" className="text-navy">Leak Detection</option>
                      <option value="drain" className="text-navy">Drain Cleaning</option>
                      <option value="installation" className="text-navy">Installation</option>
                      <option value="maintenance" className="text-navy">Maintenance</option>
                    </select>
                    <svg className="absolute right-5 top-1/2 -translate-y-1/2 w-5 h-5 text-white/60 pointer-events-none" viewBox="0 0 24 24" fill="none">
                      <path d="M19 9l-7 7-7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                </div>

                {/* Submit Button */}
                <button type="submit" className="w-full bg-primary hover:bg-primary-hover text-white font-semibold py-4 px-6 rounded-xl transition-all flex items-center justify-center gap-3">
                  Get In Touch
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
                    <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </form>

              {/* Bottom Info Boxes */}
              <div className="grid sm:grid-cols-2 gap-5 mt-8">
                {/* Emergency Call Box */}
                <div className="bg-white/5 border border-white/10 rounded-xl p-5 flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-primary" viewBox="0 0 24 24" fill="none">
                      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <div>
                    <p className="text-white/60 text-sm">Emergency Call</p>
                    <p className="text-white font-bold">+1 (305) 123-4567</p>
                  </div>
                </div>

                {/* Working Hours Box */}
                <div className="bg-white/5 border border-white/10 rounded-xl p-5 flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-primary" viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
                      <path d="M12 6v6l4 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                  </div>
                  <div>
                    <p className="text-white/60 text-sm">Working Hours</p>
                    <p className="text-white font-bold">8:00am - 6:00pm</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      {/* FAQ Section */}
      <section className="py-16 sm:py-24 bg-light">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
            {/* Left - Image */}
            <motion.div
              className="relative rounded-2xl sm:rounded-3xl overflow-hidden h-[250px] sm:h-[350px] lg:h-[500px] lg:sticky lg:top-32"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <img
                src="https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=800&q=80"
                alt="Plumber"
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Right - FAQ */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <span className="section-subtitle">FAQ</span>
              <h2 className="section-title text-navy mb-8">
                Frequently asked questions
              </h2>

              <div className="space-y-4">
                {faqs.map((faq, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-xl overflow-hidden"
                  >
                    <button
                      className="w-full px-6 py-4 flex items-center justify-between text-left"
                      onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    >
                      <span className="font-semibold text-navy">{faq.question}</span>
                      <svg
                        className={`w-5 h-5 text-primary transition-transform ${openFaq === index ? 'rotate-180' : ''}`}
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <path d="M19 9l-7 7-7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </button>
                    {openFaq === index && (
                      <div className="px-6 pb-4">
                        <p className="text-gray-600">{faq.answer}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Home
