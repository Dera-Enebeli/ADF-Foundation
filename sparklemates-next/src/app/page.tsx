'use client';

import Image from 'next/image';
import { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Sparkles, Home, Building2, Sofa, Bug, ArrowRight, Phone, Mail, MapPin, Instagram, Menu, X, Star, CheckCircle, Clock, Shield, AlertTriangle, RefreshCw, CreditCard, FileText, ArrowDown, ArrowUp } from 'lucide-react';

const services = [
  { icon: Sparkles, title: 'Deep Cleaning', desc: 'Thorough cleaning of every corner, leaving your space spotless and fresh.', price: '$50 - $150', priceLoading: false, color: 'from-amber-400 to-orange-500' },
  { icon: Building2, title: 'Post Construction', desc: 'Remove dust, debris, and residues after building or renovation.', price: 'Custom Quote', priceLoading: true, color: 'from-slate-400 to-zinc-600' },
  { icon: Home, title: 'Post Renovation', desc: 'Transform your renovated space into a clean, livable environment.', price: 'Custom Quote', priceLoading: true, color: 'from-violet-400 to-purple-600' },
  { icon: Building2, title: 'Move In / Move Out', desc: 'Full property cleaning for seamless transitions.', price: 'Custom Quote', priceLoading: true, color: 'from-emerald-400 to-teal-500' },
  { icon: Sofa, title: 'Upholstery Care', desc: 'Professional cleaning for furniture, mattresses, and fabrics.', price: 'Custom Quote', priceLoading: true, color: 'from-rose-400 to-pink-600' },
  { icon: Bug, title: 'Fumigation', desc: 'Eliminate pests and ensure a healthy, hygienic space.', price: 'Custom Quote', priceLoading: true, color: 'from-lime-400 to-green-600' },
];

const requirements = [
  'Be able to carry out cleaning duties efficiently',
  'Have basic understanding of English',
  'Have experience in residential or commercial cleaning (added advantage)',
  'Be familiar with cleaning tools and equipment',
  'Be honest, hardworking, and detail-oriented',
  'Be punctual, neat in appearance, and willing to learn',
];

const stats = [
  { number: '500+', label: 'Happy Clients' },
  { number: '5+', label: 'Years Experience' },
  { number: '100%', label: 'Satisfaction' },
  { number: '24/7', label: 'Available' },
];

const whyChooseUs = [
  { icon: CheckCircle, title: 'Verified Professionals', desc: 'Trained & background-checked experts' },
  { icon: Star, title: 'Premium Quality', desc: 'We don\'t leave until it sparkles' },
  { icon: Clock, title: 'Flexible Schedule', desc: 'Services at your convenience' },
  { icon: Shield, title: 'Insured & Safe', desc: 'Fully bonded and guaranteed' },
];

const serviceTerms = [
  'Full payment is required to secure your booking.',
  'Booked dates are held only till the end of the invoice day.',
  'Electricity & water must be available throughout the cleaning. Rescheduling due to lack of either attracts logistics charges.',
  'Our service covers cleaning only. Moving, clearing, removing, or detaching items must be done before arrival. Extra tasks attract additional fees (prior notice required).',
  'No artisans should be on-site during cleaning. Any re-cleaning caused by ongoing work attracts extra charges.',
  'If the site is not ready on the agreed date, the client bears logistics costs or forfeits payment (no refunds). 24-hour notice is advised for rescheduling.',
  'Only services listed on your invoice will be rendered. Additional services (polishing, upholstery, rugs, outdoor areas, etc.) attract extra fees.',
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { scrollY } = useScroll();
  
  const navLinks = [
    { href: '#home', label: 'Home' },
    { href: '#about', label: 'About' },
    { href: '#services', label: 'Services' },
    { href: '#careers', label: 'Careers' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md shadow-sm"
      style={{
        backgroundColor: scrollY.get() > 100 ? 'rgba(255,255,255,0.95)' : 'rgba(255,255,255,0)',
      }}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8">
        <div className="flex justify-between items-center h-14 sm:h-16 lg:h-20">
          <motion.a href="#home" className="flex items-center gap-2 sm:gap-3" whileHover={{ scale: 1.02 }}>
            <div className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 rounded-lg sm:rounded-xl overflow-hidden shadow-lg">
              <Image src="/spakle-logo.png" alt="Sparklemates" width={48} height={48} className="w-full h-full object-cover" />
            </div>
            <span className="text-sm sm:text-base lg:text-xl font-bold text-royal">Sparklemates<span className="text-brand">.ng</span></span>
          </motion.a>

          <div className="hidden md:flex items-center gap-4 lg:gap-8">
            {navLinks.map((link) => (
              <motion.a
                key={link.href}
                href={link.href}
                className="text-dark hover:text-brand font-medium text-sm lg:text-base transition-colors"
                whileHover={{ y: -2 }}
              >
                {link.label}
              </motion.a>
            ))}
            <motion.a
              href="#contact"
              className="bg-accent hover:bg-accent-dark text-white px-4 sm:px-5 lg:px-6 py-2 lg:py-2.5 rounded-full font-semibold text-sm lg:text-base transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Book Now
            </motion.a>
          </div>

          <button
            className="md:hidden p-1.5 sm:p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t"
          >
            <div className="px-4 py-4 space-y-3">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="block text-dark hover:text-brand font-medium py-2"
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                className="block bg-accent text-white text-center px-6 py-3 rounded-full font-semibold"
                onClick={() => setIsOpen(false)}
              >
                Book Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

function Hero() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 150]);
  const y2 = useTransform(scrollY, [0, 500], [0, -100]);

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-mesh">
      <div className="absolute inset-0 bg-gradient-to-br from-sky-light/20 via-white to-white" />
      
      <motion.div
        style={{ y: y1 }}
        className="absolute top-32 sm:top-40 right-0 w-[300px] sm:w-[400px] lg:w-[500px] h-[300px] sm:h-[400px] lg:h-[500px] rounded-full bg-sky/20 blur-3xl"
      />
      <motion.div
        style={{ y: y2 }}
        className="absolute bottom-20 sm:bottom-32 left-0 w-[200px] sm:w-[300px] lg:w-[400px] h-[200px] sm:h-[300px] lg:h-[400px] rounded-full bg-brand/20 blur-3xl"
      />

      <div className="absolute top-24 left-4 sm:left-10 w-3 sm:w-4 h-3 sm:h-4 bg-brand rounded-full animate-ping" />
      <div className="absolute top-32 sm:top-40 right-8 sm:right-20 w-2 sm:w-3 h-2 sm:h-3 bg-accent rounded-full animate-pulse" />
      <div className="absolute bottom-32 sm:bottom-40 left-1/4 w-1.5 sm:w-2 h-1.5 sm:h-2 bg-royal rounded-full animate-ping" style={{ animationDelay: '1s' }} />

      <div className="relative max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="text-center lg:text-left"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-brand/10 text-brand px-3 py-1.5 rounded-full text-xs sm:text-sm font-semibold mb-4"
            >
              <span className="w-2 h-2 bg-brand rounded-full animate-pulse" />
              Premium Cleaning Services
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl xl:text-7xl font-extrabold text-royal leading-tight mb-3 sm:mb-4"
            >
              Let&apos;s turn your space from
              <span className="text-gradient block mt-1 sm:mt-2"> dusty to dazzling!</span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-sm sm:text-base md:text-lg text-gray-text mb-5 sm:mb-6 max-w-xl mx-auto lg:mx-0"
            >
              We handle the mess, you enjoy the sparkle! Professional cleaning services that transform your environment.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="flex flex-row gap-2 sm:gap-3 justify-center lg:justify-start"
            >
              <motion.a
                href="#contact"
                className="group bg-gradient-to-r from-royal to-brand text-white px-4 sm:px-6 lg:px-8 py-2.5 sm:py-3 lg:py-4 rounded-full font-bold text-xs sm:text-sm lg:text-lg hover:shadow-xl transition-all flex items-center justify-center gap-1.5 sm:gap-2 whitespace-nowrap"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Book a Cleaning
                <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform" />
              </motion.a>
              <motion.a
                href="#services"
                className="border-2 border-royal text-royal px-4 sm:px-6 lg:px-8 py-2.5 sm:py-3 lg:py-4 rounded-full font-bold text-xs sm:text-sm lg:text-lg hover:bg-royal hover:text-white transition-all flex items-center justify-center gap-1.5 sm:gap-2 whitespace-nowrap"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Our Services
              </motion.a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="mt-6 sm:mt-8 flex items-center justify-center lg:justify-start gap-4"
            >
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <motion.div
                    key={i}
                    className="w-8 sm:w-10 lg:w-12 h-8 sm:h-10 lg:h-12 rounded-full bg-gradient-to-br from-sky to-brand flex items-center justify-center text-white text-xs sm:text-sm font-bold border-2 border-white shadow-md"
                    whileHover={{ scale: 1.1, zIndex: 10 }}
                  >
                    {String.fromCharCode(64 + i)}
                  </motion.div>
                ))}
              </div>
              <div>
                <div className="font-bold text-dark text-sm sm:text-base">500+ Happy Clients</div>
                <div className="text-xs sm:text-sm text-gray-text">Across Abuja & Nigeria</div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="relative z-10 bg-white rounded-3xl shadow-2xl p-6 lg:p-8 border border-sky-light/30"
            >
              <div className="grid grid-cols-2 gap-3 lg:gap-4">
                {services.slice(0, 4).map((service, i) => (
                  <motion.div
                    key={service.title}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                    whileHover={{ scale: 1.05 }}
                    className="bg-gradient-to-br from-sky-light/20 to-white rounded-xl lg:rounded-2xl p-4 lg:p-6 text-center hover:shadow-lg transition-all cursor-pointer"
                  >
                    <service.icon className="w-6 h-6 lg:w-8 lg:h-8 mx-auto mb-2 text-brand" />
                    <div className="font-bold text-royal text-xs lg:text-sm">{service.title}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            
            <motion.div
              animate={{ y: [0, 15, 0], rotate: [0, 5, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              className="absolute -top-4 lg:-top-6 -right-4 lg:-right-6 w-20 lg:w-28 h-20 lg:h-28 bg-white rounded-2xl lg:rounded-3xl overflow-hidden shadow-2xl z-20"
            >
              <Image src="/spakle-logo.png" alt="Sparklemates" width={112} height={112} className="w-full h-full object-cover" />
            </motion.div>
            <motion.div
              animate={{ y: [0, -10, 0], rotate: [0, -5, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="absolute -bottom-2 lg:-bottom-4 -left-4 lg:-left-8 w-16 lg:w-20 h-16 lg:h-20 bg-white rounded-xl lg:rounded-2xl overflow-hidden shadow-xl z-20"
            >
              <Image src="/spakle-logo.png" alt="Sparklemates" width={80} height={80} className="w-full h-full object-cover" />
            </motion.div>

            {[
              { top: '20%', left: '60%', duration: 3 },
              { top: '30%', left: '40%', duration: 4 },
              { top: '85%', left: '75%', duration: 2.5 },
              { top: '90%', left: '25%', duration: 3.5 },
              { top: '95%', left: '5%', duration: 4.5 },
              { top: '75%', left: '65%', duration: 2 },
            ].map((bubble, i) => (
              <motion.div
                key={i}
                className="absolute w-2 lg:w-3 h-2 lg:h-3 bg-brand/30 rounded-full"
                style={{
                  top: bubble.top,
                  left: bubble.left,
                }}
                animate={{
                  y: [0, -20, 0],
                  opacity: [0.3, 0.8, 0.3],
                }}
                transition={{
                  duration: bubble.duration,
                  repeat: Infinity,
                  delay: i * 0.5,
                }}
              />
            ))}
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 rounded-full border-2 border-royal/30 flex justify-center pt-2"
        >
          <motion.div className="w-1.5 h-3 bg-brand rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-sky-light/30 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand/10 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <motion.div
              animate={{ rotate: [0, 5, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
              className="bg-gradient-to-br from-sky-light via-sky to-brand rounded-2xl lg:rounded-[3rem] p-6 lg:p-12 aspect-square max-w-sm mx-auto lg:max-w-none flex items-center justify-center"
            >
              <div className="text-center">
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-28 lg:w-40 mx-auto mb-3 lg:mb-4 bg-white rounded-2xl lg:rounded-3xl overflow-hidden shadow-xl"
                >
                  <Image src="/spakle-logo.png" alt="Sparklemates" width={160} height={160} className="w-full h-full object-cover" />
                </motion.div>
                <div className="text-xl lg:text-3xl font-bold text-white">Sparklemates.ng</div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, type: 'spring' }}
              className="absolute -bottom-4 -right-4 lg:-bottom-6 lg:-right-6 bg-accent text-white px-4 lg:px-6 py-3 lg:py-4 rounded-xl lg:rounded-2xl shadow-xl"
            >
              <div className="font-bold text-xl lg:text-2xl">5+</div>
              <div className="text-xs lg:text-sm">Years Experience</div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-block bg-brand/10 text-brand px-4 py-2 rounded-full text-sm font-semibold mb-4"
            >
              About Us
            </motion.div>
            
            <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-royal mb-4 lg:mb-6">
              Because a clean space is a <span className="text-brand">happy space!</span>
            </h2>
            
            <p className="text-base lg:text-lg text-gray-text mb-4 lg:mb-6 leading-relaxed">
              At Sparklemates.ng, we believe everyone deserves to live and work in a clean, healthy environment. Our team of dedicated professionals is committed to delivering exceptional cleaning services that exceed expectations.
            </p>
            
            <p className="text-base lg:text-lg text-gray-text mb-8 lg:mb-10 leading-relaxed">
              From post-construction cleanup to regular home maintenance, we bring sparkle to every corner. Our attention to detail and commitment to quality has made us one of Abuja&apos;s most trusted cleaning companies.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-2xl lg:text-3xl xl:text-4xl font-bold text-brand mb-1">{stat.number}</div>
                  <div className="text-xs sm:text-sm text-gray-text">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="py-24 bg-gradient-to-b from-white via-sky-light/20 to-white relative overflow-hidden">
      <div className="absolute inset-0 bg-mesh opacity-50" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-block bg-brand/10 text-brand px-4 py-2 rounded-full text-sm font-semibold mb-4">
            Our Services
          </div>
          <h2 className="text-4xl lg:text-6xl font-bold text-royal mb-4">
            Professional Cleaning
            <span className="text-gradient block">Solutions</span>
          </h2>
          <p className="text-xl text-gray-text max-w-2xl mx-auto">
            We handle the mess, you enjoy the sparkle! Explore our range of premium cleaning services.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -15, transition: { duration: 0.3 } }}
              className="group bg-white rounded-2xl lg:rounded-3xl shadow-lg hover:shadow-2xl transition-all p-6 lg:p-8 border border-sky-light/30 overflow-hidden relative"
            >
              <div className={`absolute top-0 right-0 w-24 lg:w-32 h-24 lg:h-32 bg-gradient-to-br ${service.color} opacity-10 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-500`} />
              
              <div className={`w-12 h-12 lg:w-14 lg:h-14 rounded-xl lg:rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-4 lg:mb-6`}>
                <service.icon className="w-6 h-6 lg:w-8 lg:h-8 text-white" />
              </div>
              
              <h3 className="text-xl lg:text-2xl font-bold text-royal mb-2 lg:mb-3 group-hover:text-brand transition-colors">{service.title}</h3>
              <p className="text-sm lg:text-base text-gray-text mb-4 lg:mb-6">{service.desc}</p>
              
              <div className="bg-gradient-to-r from-sky-light/30 to-brand/10 rounded-xl lg:rounded-2xl p-3 lg:p-4">
                {service.priceLoading ? (
                  <div className="flex items-center gap-2">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      className="w-4 h-4 lg:w-5 lg:h-5 border-2 border-brand border-t-transparent rounded-full"
                    />
                    <span className="text-brand font-semibold text-sm lg:text-base">Get Custom Quote</span>
                  </div>
                ) : (
                  <>
                    <div className="text-xs lg:text-sm text-gray-text mb-1">Starting from</div>
                    <div className="text-xl lg:text-2xl font-bold text-brand">{service.price}</div>
                    <div className="text-xs text-gray-text mt-1">*Price varies by space size</div>
                  </>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceTerms() {
  return (
    <section className="py-20 lg:py-28 bg-gradient-to-b from-white via-sky-light/20 to-white relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-20 left-0 w-64 h-64 bg-brand/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 lg:mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center justify-center w-14 h-14 lg:w-16 lg:h-16 bg-gradient-to-r from-royal to-brand rounded-2xl mb-4 lg:mb-6 shadow-lg"
          >
            <FileText className="w-6 h-6 lg:w-8 lg:h-8 text-white" />
          </motion.div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-royal mb-3 lg:mb-4">
            Service Terms & Policies
          </h2>
          <p className="text-base lg:text-xl text-gray-text max-w-2xl mx-auto">
            Please read our terms carefully before booking.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 bg-card rounded-[18px] p-6 lg:p-8 shadow-[0_10px_30px_rgba(13,46,110,0.08)] border border-sky-light/30"
          >
            <div className="flex items-center gap-3 mb-5 lg:mb-6">
              <div className="w-10 h-10 bg-gradient-to-r from-royal to-brand rounded-xl flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-xl lg:text-2xl font-bold text-royal">Service Terms</h3>
            </div>
            <ul className="space-y-3 lg:space-y-4">
              {serviceTerms.map((term, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="flex items-start gap-3"
                >
                  <span className="w-5 h-5 rounded-full bg-gradient-to-r from-brand to-royal flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle className="w-3 h-3 text-white" />
                  </span>
                  <span className="text-sm lg:text-base text-gray-text leading-relaxed">{term}</span>
                </motion.li>
              ))}
            </ul>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="mt-6 p-4 bg-accent/10 rounded-xl border border-accent/20"
            >
              <p className="text-sm text-royal font-medium">Please read and agree before making payment.</p>
            </motion.div>
          </motion.div>

          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-gradient-to-br from-teal to-[#1EB5C9] rounded-[18px] p-6 lg:p-8 text-white shadow-lg"
            >
              <div className="flex items-center gap-3 mb-4 lg:mb-5">
                <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                  <RefreshCw className="w-5 h-5" />
                </div>
                <h3 className="text-lg lg:text-xl font-bold">Service Redo Policy</h3>
              </div>
              <p className="text-sm lg:text-base text-white/90 mb-4 leading-relaxed">
                Clients may request a redo within 48 hours for unsatisfactory areas.
              </p>
              <p className="text-sm lg:text-base text-white/90 leading-relaxed">
                A return date will be scheduled for correction.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="bg-gradient-to-br from-[#F47C20] to-[#FF8A00] rounded-[18px] p-6 lg:p-8 text-white shadow-lg"
            >
              <div className="flex items-center gap-3 mb-4 lg:mb-5">
                <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                  <CreditCard className="w-5 h-5" />
                </div>
                <h3 className="text-lg lg:text-xl font-bold">Payment & Refund Policy</h3>
              </div>
              <ul className="space-y-2 text-sm lg:text-base text-white/90">
                <li className="flex items-start gap-2">
                  <ArrowDown className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span>Full payment required before service commencement</span>
                </li>
                <li className="flex items-start gap-2">
                  <ArrowDown className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span>Additional services will be communicated prior</span>
                </li>
                <li className="flex items-start gap-2">
                  <ArrowDown className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span>No Refund Policy: All payments are final</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

function WhyChooseUs() {
  return (
    <section className="py-16 lg:py-24 bg-gradient-to-r from-royal via-brand to-royal relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-40 lg:w-64 h-40 lg:h-64 bg-sky/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-48 lg:w-96 h-48 lg:h-96 bg-accent/20 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 lg:mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            className="w-16 h-16 lg:w-20 lg:h-20 mx-auto mb-4 lg:mb-6 bg-white rounded-xl lg:rounded-2xl overflow-hidden shadow-xl"
          >
            <Image src="/spakle-logo.png" alt="Sparklemates" width={80} height={80} className="w-full h-full object-cover" />
          </motion.div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-white mb-3 lg:mb-4">
            Why Choose Sparklemates?
          </h2>
          <p className="text-base lg:text-xl text-sky-light max-w-2xl mx-auto">
            We&apos;re committed to delivering excellence in every clean.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {whyChooseUs.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-white/10 backdrop-blur-sm rounded-xl lg:rounded-3xl p-4 lg:p-8 text-center border border-white/10 hover:bg-white/20 transition-all cursor-pointer group"
            >
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
                className="w-10 h-10 lg:w-16 lg:h-16 rounded-xl lg:rounded-2xl bg-accent flex items-center justify-center mx-auto mb-3 lg:mb-4"
              >
                <item.icon className="w-5 h-5 lg:w-8 lg:h-8 text-white" />
              </motion.div>
              <h3 className="text-sm lg:text-xl font-bold text-white mb-1 lg:mb-2 group-hover:text-sky-light transition-colors">{item.title}</h3>
              <p className="text-xs lg:text-base text-sky-light">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Careers() {
  return (
    <section id="careers" className="py-16 lg:py-24 bg-gradient-to-b from-sky-light/30 via-white to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-royal to-brand rounded-2xl lg:rounded-[3rem] overflow-hidden shadow-2xl"
        >
          <div className="grid lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-6 lg:p-12 xl:p-16"
            >
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                className="inline-block bg-accent text-white px-3 lg:px-4 py-1.5 lg:py-2 rounded-full text-xs lg:text-sm font-semibold mb-4 lg:mb-6"
              >
                We&apos;re Hiring!
              </motion.div>
              
              <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-white mb-4 lg:mb-6">
                Join Our Team
              </h2>
              <p className="text-base lg:text-xl text-sky-light mb-6 lg:mb-8">
                Sparklemates.ng is expanding and we&apos;re looking for reliable, hardworking cleaners to join our growing team.
              </p>
              
              <motion.a
                href="https://wa.me/2349039923232"
                className="inline-flex items-center gap-2 lg:gap-3 bg-accent hover:bg-accent-dark text-white px-5 lg:px-8 py-3 lg:py-4 rounded-full font-bold text-sm lg:text-lg transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Phone className="w-4 h-4 lg:w-5 lg:h-5" />
                <span className="hidden sm:inline">Call or WhatsApp:</span> 0903 992 3232
              </motion.a>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white p-6 lg:p-12 xl:p-16"
            >
              <h3 className="text-xl lg:text-2xl font-bold text-royal mb-4 lg:mb-6">Requirements</h3>
              <ul className="space-y-3 lg:space-y-4">
                {requirements.map((req, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start gap-2 lg:gap-3"
                  >
                    <span className="w-5 h-5 lg:w-6 lg:h-6 rounded-full bg-brand/10 text-brand flex items-center justify-center text-xs lg:text-sm flex-shrink-0 mt-0.5">
                      <CheckCircle className="w-3 h-3 lg:w-4 lg:h-4" />
                    </span>
                    <span className="text-sm lg:text-base text-gray-text">{req}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-16 lg:py-24 bg-white relative overflow-hidden">
      <div className="absolute top-20 left-0 w-40 lg:w-64 h-40 lg:h-64 bg-sky-light/30 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-0 w-48 lg:w-96 h-48 lg:h-96 bg-brand/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 lg:mb-16"
        >
          <div className="flex items-center justify-center gap-2 lg:gap-3 mb-3 lg:mb-4">
            <div className="w-8 h-8 lg:w-10 lg:h-10 rounded-xl overflow-hidden shadow-md">
              <Image src="/spakle-logo.png" alt="Sparklemates" width={40} height={40} className="w-full h-full object-cover" />
            </div>
            <div className="bg-brand/10 text-brand px-3 lg:px-4 py-1.5 lg:py-2 rounded-full text-xs lg:text-sm font-semibold">
              Contact Us
            </div>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-royal mb-3 lg:mb-4">
            Get In Touch
          </h2>
          <p className="text-base lg:text-xl text-gray-text max-w-2xl mx-auto">
            Ready to transform your space? Contact us today for a free quote!
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-4 lg:space-y-6"
          >
            {[
              { icon: Phone, title: 'Phone / WhatsApp', value: '0903 992 3232', href: 'tel:09039923232' },
              { icon: Mail, title: 'Email', value: 'sparklematesng@gmail.com', href: 'mailto:sparklematesng@gmail.com' },
              { icon: MapPin, title: 'Location', value: 'Abuja, Nigeria', href: null },
              { icon: Instagram, title: 'Instagram', value: '@Sparklemates.ng', href: 'https://instagram.com/Sparklemates.ng' },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className="flex items-start gap-3 lg:gap-4 p-4 lg:p-6 bg-gradient-to-r from-sky-light/20 to-white rounded-xl lg:rounded-2xl hover:shadow-lg transition-all"
              >
                <div className="w-10 lg:w-14 h-10 lg:h-14 rounded-xl bg-gradient-to-r from-royal to-brand flex items-center justify-center flex-shrink-0">
                  <item.icon className="w-4 h-4 lg:w-6 lg:h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-sm lg:text-lg font-bold text-royal mb-0.5 lg:mb-1">{item.title}</h3>
                  {item.href ? (
                    <a href={item.href} className="text-sm lg:text-xl font-semibold text-brand hover:underline break-all">{item.value}</a>
                  ) : (
                    <p className="text-sm lg:text-xl font-semibold text-brand">{item.value}</p>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-sky-light/30 to-white rounded-2xl lg:rounded-3xl p-6 lg:p-8 shadow-xl"
          >
            <h3 className="text-xl lg:text-2xl font-bold text-royal mb-4 lg:mb-6">Send Us a Message</h3>
            <form className="space-y-3 lg:space-y-4" onSubmit={(e) => e.preventDefault()}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <input 
                  type="text" 
                  placeholder="Your Name" 
                  className="w-full px-4 lg:px-6 py-3 lg:py-4 rounded-xl lg:rounded-2xl border border-sky-light focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20 transition-all text-base"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
              >
                <input 
                  type="tel" 
                  placeholder="Phone Number" 
                  className="w-full px-4 lg:px-6 py-3 lg:py-4 rounded-xl lg:rounded-2xl border border-sky-light focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20 transition-all text-base"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <select className="w-full px-4 lg:px-6 py-3 lg:py-4 rounded-xl lg:rounded-2xl border border-sky-light focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20 transition-all bg-white text-base">
                  <option>Select Service</option>
                  {services.map(s => (
                    <option key={s.title}>{s.title}</option>
                  ))}
                </select>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                <textarea 
                  placeholder="Tell us about your space..." 
                  rows={3}
                  className="w-full px-4 lg:px-6 py-3 lg:py-4 rounded-xl lg:rounded-2xl border border-sky-light focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20 transition-all resize-none text-base"
                />
              </motion.div>
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="w-full bg-gradient-to-r from-royal to-brand text-white py-3 lg:py-4 rounded-xl lg:rounded-2xl font-bold text-base lg:text-lg hover:shadow-2xl transition-all"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Get Free Quote
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <motion.button
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 20 }}
      exit={{ opacity: 0, y: 20 }}
      onClick={scrollToTop}
      className="fixed bottom-6 right-6 z-50 bg-gradient-to-r from-royal to-brand text-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
    >
      <ArrowUp className="w-5 h-5" />
    </motion.button>
  );
}

function Footer() {
  return (
    <footer className="bg-gradient-to-r from-royal to-brand py-12 lg:py-16 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-40 lg:w-64 h-40 lg:h-64 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-48 lg:w-96 h-48 lg:h-96 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-10 mb-8 lg:mb-10">
          <div className="col-span-2 md:col-span-2">
            <motion.a
              href="#home"
              className="flex items-center gap-2 lg:gap-3 mb-3 lg:mb-4"
              whileHover={{ scale: 1.02 }}
            >
              <div className="w-10 lg:w-14 h-10 lg:h-14 rounded-xl bg-white/20 overflow-hidden">
                <Image src="/spakle-logo.png" alt="Sparklemates" width={56} height={56} className="w-full h-full object-cover" />
              </div>
              <span className="text-lg lg:text-2xl font-bold text-white">Sparklemates<span className="text-sky">.ng</span></span>
            </motion.a>
            <p className="text-sky-light max-w-md text-sm lg:text-base mb-4 lg:mb-6">
              Let&apos;s turn your space from dusty to dazzling! Professional cleaning services across Abuja and Nigeria.
            </p>
            <div className="flex gap-2 lg:gap-4">
              {[
                { icon: Phone, href: 'tel:09039923232' },
                { icon: Mail, href: 'mailto:sparklematesng@gmail.com' },
                { icon: Instagram, href: 'https://instagram.com/Sparklemates.ng' },
              ].map((social, i) => (
                <motion.a
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 lg:w-12 h-9 lg:h-12 rounded-lg lg:rounded-xl bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                  whileHover={{ scale: 1.1, y: -3 }}
                >
                  <social.icon className="w-4 h-4 lg:w-5 lg:h-5 text-white" />
                </motion.a>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-3 lg:mb-4 text-sm lg:text-lg">Quick Links</h4>
            <ul className="space-y-2 lg:space-y-3">
              {['Home', 'About', 'Services', 'Careers', 'Contact'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="text-xs lg:text-base text-sky-light hover:text-white transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-3 lg:mb-4 text-sm lg:text-lg">Services</h4>
            <ul className="space-y-2 lg:space-y-3">
              {services.slice(0, 5).map((s) => (
                <li key={s.title} className="text-xs lg:text-base text-sky-light">{s.title}</li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/20 pt-6 lg:pt-8 text-center">
          <p className="text-xs lg:text-base text-sky-light">© 2024 Sparklemates.ng. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <ServiceTerms />
      <WhyChooseUs />
      <Careers />
      <Contact />
      <Footer />
      <ScrollToTop />
    </main>
  );
}
