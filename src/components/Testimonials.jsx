import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const Testimonials = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [currentIndex, setCurrentIndex] = useState(0)

  const testimonials = [
    {
      quote: "Plumbo saved us during a midnight emergency. Their team arrived within 30 minutes and fixed our burst pipe professionally. Absolutely recommend their services!",
      name: "Sarah Mitchell",
      location: "Downtown District",
      avatar: "https://i.pravatar.cc/100?img=1"
    },
    {
      quote: "We hired Plumbo for our complete home renovation. Their attention to detail and clean workmanship exceeded our expectations. Fair pricing too!",
      name: "Michael Chen",
      location: "Riverside Area",
      avatar: "https://i.pravatar.cc/100?img=3"
    },
    {
      quote: "Professional, punctual, and incredibly skilled. They diagnosed a complex leak issue that other plumbers missed. Truly experts in their field.",
      name: "Emily Rodriguez",
      location: "Harbor View",
      avatar: "https://i.pravatar.cc/100?img=5"
    },
    {
      quote: "The team at Plumbo transformed our outdated bathroom into a modern sanctuary. Their design suggestions were invaluable. Highly recommended!",
      name: "David Thompson",
      location: "Oak Hills",
      avatar: "https://i.pravatar.cc/100?img=8"
    }
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [testimonials.length])

  return (
    <section id="testimonials" className="py-24 lg:py-32 bg-light" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="section-subtitle">Testimonials</span>
            <h2 className="section-title text-navy mb-6">
              What our clients say about us
            </h2>
            <p className="text-gray-600 leading-relaxed mb-8">
              Don't just take our word for it. Here's what our satisfied customers have to say about their experience with Plumbo.
            </p>

            {/* Stats */}
            <div className="flex items-center gap-8 mb-8">
              <div>
                <div className="flex items-center gap-1 text-yellow-400 mb-1">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                    </svg>
                  ))}
                </div>
                <p className="text-sm text-gray-600">4.9 out of 5 stars</p>
              </div>
              <div className="w-px h-12 bg-gray-300"></div>
              <div>
                <span className="text-3xl font-bold text-navy">3,500+</span>
                <p className="text-sm text-gray-600">Happy Customers</p>
              </div>
            </div>

            {/* Navigation Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    currentIndex === index ? 'bg-primary w-8' : 'bg-gray-300'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
          </motion.div>

          {/* Testimonial Card */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative bg-white rounded-2xl p-8 lg:p-10 shadow-xl">
              {/* Quote Icon */}
              <div className="absolute -top-4 -left-4 w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
                </svg>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                >
                  <p className="text-lg text-gray-700 leading-relaxed mb-8">
                    "{testimonials[currentIndex].quote}"
                  </p>

                  <div className="flex items-center gap-4">
                    <img
                      src={testimonials[currentIndex].avatar}
                      alt={testimonials[currentIndex].name}
                      className="w-14 h-14 rounded-full object-cover"
                    />
                    <div>
                      <h4 className="font-bold text-navy">{testimonials[currentIndex].name}</h4>
                      <p className="text-sm text-gray-500">{testimonials[currentIndex].location}</p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Background Decoration */}
            <div className="absolute -bottom-4 -right-4 w-full h-full bg-primary/10 rounded-2xl -z-10"></div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials
