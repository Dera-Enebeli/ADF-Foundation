"use client";

import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const images = [
  "/Ngo-images/alikodangotefoundation_10304112.jpg",
  "/Ngo-images/alikodangotefoundation_10304218.jpg",
  "/Ngo-images/alikodangotefoundation_10304251.jpg",
  "/Ngo-images/alikodangotefoundation_11173729.jpg",
  "/Ngo-images/alikodangotefoundation_11360760.jpg",
  "/Ngo-images/alikodangotefoundation_11360886.jpg",
  "/Ngo-images/alikodangotefoundation_11360919.jpg",
  "/Ngo-images/alikodangotefoundation_11360942.jpg",
  "/Ngo-images/alikodangotefoundation_11361017.jpg",
  "/Ngo-images/alikodangotefoundation_11449679.jpg",
  "/Ngo-images/alikodangotefoundation_11449834.jpg",
  "/Ngo-images/alikodangotefoundation_11472848.jpg",
  "/Ngo-images/alikodangotefoundation_11472909.jpg",
  "/Ngo-images/alikodangotefoundation_11472971.jpg",
  "/Ngo-images/alikodangotefoundation_11472993.jpg",
  "/Ngo-images/alikodangotefoundation_11473011.jpg",
  "/Ngo-images/alikodangotefoundation_11473026.jpg",
  "/Ngo-images/alikodangotefoundation_11473059.jpg",
  "/Ngo-images/alikodangotefoundation_11765622.jpg",
  "/Ngo-images/alikodangotefoundation_11765762.jpg",
  "/Ngo-images/alikodangotefoundation_11765790.jpg",
  "/Ngo-images/alikodangotefoundation_11852690.jpg",
  "/Ngo-images/alikodangotefoundation_11861282.jpg",
  "/Ngo-images/alikodangotefoundation_11892060.jpg",
  "/Ngo-images/alikodangotefoundation_11892138.jpg",
  "/Ngo-images/alikodangotefoundation_11892181.jpg",
  "/Ngo-images/alikodangotefoundation_12225313.jpg",
  "/Ngo-images/alikodangotefoundation_12280781.jpg",
  "/Ngo-images/alikodangotefoundation_12280904.jpg",
  "/Ngo-images/alikodangotefoundation_12280923.jpg",
  "/Ngo-images/alikodangotefoundation_12491655.jpg",
  "/Ngo-images/alikodangotefoundation_12555574.jpg",
  "/Ngo-images/alikodangotefoundation_12555675.jpg",
  "/Ngo-images/alikodangotefoundation_12555701.jpg",
  "/Ngo-images/alikodangotefoundation_12555720.jpg",
  "/Ngo-images/alikodangotefoundation_12555742.jpg",
  "/Ngo-images/alikodangotefoundation_12555762.jpg",
  "/Ngo-images/alikodangotefoundation_8383257.jpg",
  "/Ngo-images/alikodangotefoundation_8383488.jpg",
  "/Ngo-images/alikodangotefoundation_8383555.jpg",
  "/Ngo-images/alikodangotefoundation_8436974.jpg",
  "/Ngo-images/alikodangotefoundation_8437039.jpg",
  "/Ngo-images/alikodangotefoundation_8437060.jpg",
  "/Ngo-images/alikodangotefoundation_8437074.jpg",
  "/Ngo-images/alikodangotefoundation_8437093.jpg",
  "/Ngo-images/alikodangotefoundation_8437113.jpg",
  "/Ngo-images/alikodangotefoundation_8437135.jpg",
  "/Ngo-images/bluenotez_293632453.jpg",
  "/Ngo-images/dangotegroup_12149820.jpg",
  "/Ngo-images/dangotegroup_12150036.jpg",
  "/Ngo-images/dangotegroup_12150066.jpg",
  "/Ngo-images/dangotegroup_12150105.jpg",
  "/Ngo-images/dangotegroup_12436592.jpg",
  "/Ngo-images/dangotegroup_12436720.jpg",
];

function Counter({ target, suffix = "" }: { target: string; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const numericValue = parseInt(target.replace(/[^0-9]/g, ""));

  useEffect(() => {
    if (isInView) {
      const duration = 2000;
      const steps = 60;
      const increment = numericValue / steps;
      let current = 0;

      const timer = setInterval(() => {
        current += increment;
        if (current >= numericValue) {
          setCount(numericValue);
          clearInterval(timer);
        } else {
          setCount(Math.floor(current));
        }
      }, duration / steps);

      return () => clearInterval(timer);
    }
  }, [isInView, numericValue]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

function ImagePlaceholder({
  className,
  label,
}: {
  className?: string;
  label: string;
}) {
  return (
    <div
      className={`bg-gradient-to-br from-[#004A87] via-[#007F52] to-[#007F52] flex items-center justify-center ${className}`}
    >
      <div className="text-center text-white/80">
        <svg
          className="w-12 h-12 mx-auto mb-2"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
        <p className="text-sm font-medium">{label}</p>
      </div>
    </div>
  );
}

function VideoPlaceholder({ className }: { className?: string }) {
  return (
    <div
      className={`bg-gradient-to-br from-[#004A87] to-[#27282C] flex items-center justify-center ${className}`}
    >
      <div className="text-center text-white">
        <svg
          className="w-16 h-16 mx-auto mb-2 opacity-80"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M8 5v14l11-7z" />
        </svg>
        <p className="text-sm font-medium">Video</p>
      </div>
    </div>
  );
}

function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 500) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!isVisible) return null;

  return (
    <motion.button
      onClick={scrollToTop}
      className="fixed bottom-8 right-8 z-50 bg-[#007F52] text-white p-4 rounded-full shadow-lg hover:bg-[#004A87] transition-colors"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
    >
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
      </svg>
    </motion.button>
  );
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = ["About", "Programs", "Impact", "Stories", "Media", "Contact"];

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/95 backdrop-blur-md shadow-md py-3 md:py-4" : "bg-transparent py-4 md:py-6"
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex items-center justify-between">
        <motion.div
          className="flex items-center gap-2 md:gap-3"
          whileHover={{ scale: 1.02 }}
        >
          <div className="relative w-8 h-8 md:w-10 md:h-10">
            <Image 
              src="/Ngo-logo.png" 
              alt="Aliko Dangote Foundation Logo"
              fill
              className="object-contain"
            />
          </div>
          <span className={`font-heading text-lg md:text-xl font-bold ${scrolled ? "text-primary" : "text-white"}`}>
            ADF
          </span>
        </motion.div>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <motion.a
              key={item}
              href={`#${item.toLowerCase()}`}
              className={`text-sm font-medium hover:text-orange transition-colors ${
                scrolled ? "text-gray-700" : "text-white/90"
              }`}
              whileHover={{ y: -2 }}
            >
              {item}
            </motion.a>
          ))}
        </div>

        {/* Desktop Donate Button */}
        <motion.button
          className={`hidden lg:block px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
            scrolled
              ? "bg-[#EF1746] text-white hover:bg-red-700"
              : "bg-white text-[#007F52] hover:bg-orange hover:text-white"
          }`}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
        >
          Donate
        </motion.button>

        {/* Mobile Menu Button */}
        <button 
          className="lg:hidden p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? (
            <svg className={`w-6 h-6 ${scrolled ? "text-gray-700" : "text-white"}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className={`w-6 h-6 ${scrolled ? "text-gray-700" : "text-white"}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <motion.div 
          className="lg:hidden absolute top-full left-0 right-0 bg-white shadow-lg"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
        >
          <div className="px-4 py-4 space-y-3">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="block text-gray-700 font-medium py-2 hover:text-primary"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item}
              </a>
            ))}
            <motion.button
              className="w-full bg-[#EF1746] text-white px-5 py-3 rounded-full font-semibold mt-2"
              whileTap={{ scale: 0.98 }}
            >
              Donate
            </motion.button>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
}

function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0">
        <Image 
          src={images[0]} 
          alt="Hero Background" 
          fill 
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#004A87]/70 via-[#007F52]/60 to-[#27282C]/80" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMtOS45NDEgMC0xOCA4LjA1OS0xOCAxOHM4LjA1OSAxOCAxOCAxOCAxOC04LjA1OSAxOC0xOC04LjA1OS0xOC0xOC0xOHptMCAzMmMtNy43MzIgMC0xNC02LjI2OC0xNC0xNHM2LjI2OC0xNCAxNC0xNCAxNCA2LjI2OCAxNCAxNC02LjI2OCAxNC0xNCAxNHoiIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iLjAyIi8+PC9nPjwvc3ZnPg==')] opacity-30" />
      </motion.div>

      <motion.div
        style={{ opacity }}
        className="relative z-10 max-w-5xl mx-auto px-4 md:px-6 text-center text-white"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <motion.div
          className="relative w-20 h-20 md:w-28 md:h-28 mx-auto mb-8"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 1, delay: 0.2, type: "spring", stiffness: 100 }}
        >
          <div className="absolute inset-0 rounded-full bg-white/20 animate-pulse" />
          <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-white/30">
            <Image 
              src="/Ngo-logo.png" 
              alt="Aliko Dangote Foundation Logo"
              fill
              className="object-contain bg-white"
            />
          </div>
        </motion.div>

        <motion.p
          className="text-[#F99A22] font-semibold uppercase tracking-[0.3em] mb-4 text-sm md:text-base"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Since 1994
        </motion.p>

        <motion.h1
          className="font-heading text-4xl md:text-6xl lg:text-8xl font-bold mb-6 md:mb-8 leading-tight"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          Aliko Dangote <span className="text-[#F99A22]">Foundation</span>
        </motion.h1>

        <motion.p
          className="text-base md:text-xl lg:text-2xl mb-10 md:mb-12 opacity-90 max-w-3xl mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          Empowering millions across Africa through health, education, and economic empowerment initiatives.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
        >
          <motion.button
            className="bg-[#EF1746] text-white px-8 md:px-10 py-4 md:py-5 rounded-full font-bold text-sm md:text-base shadow-lg shadow-[#EF1746]/30"
            whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(239, 23, 70, 0.4)" }}
            whileTap={{ scale: 0.98 }}
          >
            Make an Impact
          </motion.button>
          <motion.button
            className="border-2 border-white/50 text-white px-8 md:px-10 py-4 md:py-5 rounded-full font-semibold text-sm md:text-base hover:bg-white hover:text-[#007F52] transition-all backdrop-blur-sm"
            whileHover={{ scale: 1.05, borderColor: "#fff" }}
            whileTap={{ scale: 0.98 }}
          >
            Watch Our Story
          </motion.button>
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 15, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <div className="w-6 h-10 rounded-full border-2 border-white/50 flex justify-center pt-2">
          <motion.div 
            className="w-1.5 h-1.5 bg-white rounded-full"
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          />
        </div>
      </motion.div>
    </section>
  );
}

function ImpactStats() {
  const stats = [
    { 
      value: "1M+", 
      label: "Households Targeted", 
      suffix: "+", 
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      )
    },
    { 
      value: "774+", 
      label: "Local Governments", 
      suffix: "+", 
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
        </svg>
      )
    },
    { 
      value: "36+", 
      label: "States Covered", 
      suffix: "+", 
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    { 
      value: "10M+", 
      label: "Bags of Rice Distributed", 
      suffix: "+", 
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
      )
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-gradient-to-br from-[#004A87] via-[#007F52] to-[#007F52] relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#F99A22] rounded-full blur-3xl" />
      </div>
      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            visible: { transition: { staggerChildren: 0.15 } },
          }}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className="text-center"
              variants={{
                hidden: { opacity: 0, y: 40 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.8 }}
            >
              <div className="w-14 h-14 md:w-16 md:h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 text-white">
                {stat.icon}
              </div>
              <h2 className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-2 md:mb-3">
                <Counter target={stat.value} suffix={stat.suffix} />
              </h2>
              <p className="text-white/80 text-sm md:text-base font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function MissionDivider() {
  return (
    <section className="py-8 md:py-12 bg-white">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <div className="flex items-center justify-center gap-4 md:gap-8">
          <div className="h-px bg-gray-200 flex-1 max-w-20 md:max-w-40"></div>
          <div className="relative w-12 h-12 md:w-16 md:h-16">
            <Image 
              src="/Ngo-logo.png" 
              alt="Aliko Dangote Foundation Logo"
              fill
              className="object-contain"
            />
          </div>
          <div className="h-px bg-gray-200 flex-1 max-w-20 md:max-w-40"></div>
        </div>
      </div>
    </section>
  );
}

function Mission() {
  return (
    <section id="about" className="py-16 md:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <motion.div
          className="grid md:grid-cols-2 gap-8 md:gap-16 items-center"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div>
            <motion.p
              className="text-orange font-semibold uppercase tracking-wider mb-3 md:mb-4 text-sm"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              Our Mission
            </motion.p>
            <h2 className="font-heading text-2xl md:text-4xl lg:text-5xl font-bold text-dark mb-4 md:mb-6">
              Africa's Largest Private Foundation
            </h2>
            <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-4 md:mb-6">
              Founded in 1994, the Aliko Dangote Foundation is the largest private foundation 
              in Sub-Saharan Africa funded by a single donor. We are committed to enhancing 
              opportunities for social change through strategic investments in health, 
              education, and economic empowerment.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed">
              Our comprehensive approach addresses critical development challenges across 
              Nigeria and the African continent, working in partnership with governments, 
              NGOs, and international organizations to create lasting impact.
            </p>
          </div>
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative h-64 md:h-96 w-full rounded-2xl overflow-hidden">
              <Image 
                src={images[1]} 
                alt="Mission Image" 
                fill 
                className="object-cover"
              />
            </div>
              <motion.div
              className="absolute -bottom-6 -left-6 bg-primary text-white p-4 md:p-6 rounded-xl shadow-lg"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <p className="font-heading text-2xl md:text-3xl font-bold">30+ Years</p>
              <p className="text-sm opacity-90">of Philanthropy</p>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function Values() {
  const values = [
    {
      title: "Compassion",
      description: "We lead with empathy, understanding the needs of those we serve.",
      image: images[49],
    },
    {
      title: "Integrity",
      description: "We operate with transparency and accountability in all our actions.",
      image: images[50],
    },
    {
      title: "Excellence",
      description: "We strive for the highest standards in everything we do.",
      image: images[51],
    },
    {
      title: "Sustainability",
      description: "We build lasting solutions that empower communities long-term.",
      image: images[52],
    },
  ];

  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <motion.div
          className="text-center mb-16 md:mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-[#004A87] font-semibold uppercase tracking-[0.2em] mb-4 text-sm">What Drives Us</p>
          <h2 className="font-heading text-3xl md:text-5xl lg:text-6xl font-bold text-dark mb-6">
            Our Values
          </h2>
          <p className="text-gray-500 text-lg md:text-xl max-w-2xl mx-auto">
            The principles that guide our mission and define our impact.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => (
            <motion.div
              key={index}
              className="group relative overflow-hidden rounded-2xl"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
            >
              <div className="relative h-72">
                <Image 
                  src={value.image} 
                  alt={value.title} 
                  fill 
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="font-heading text-xl font-bold text-white mb-2">{value.title}</h3>
                  <p className="text-white/80 text-sm">{value.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FocusAreas() {
  const areas = [
    {
      title: "Health",
      description: "Fighting malnutrition, strengthening community health systems, and supporting vaccination programs.",
      color: "#007F52",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      ),
    },
    {
      title: "Education",
      description: "Providing scholarships, building school infrastructure, and supporting youth empowerment programs.",
      color: "#004A87",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l9-5-9-5-9 5 9 5z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l9-5-9-5-9 5 9 5z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14v7" />
        </svg>
      ),
    },
    {
      title: "Economic Empowerment",
      description: "Supporting community livelihood initiatives, job creation, and entrepreneurship development.",
      color: "#F99A22",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      ),
    },
    {
      title: "Humanitarian Relief",
      description: "National food intervention programs and emergency support for vulnerable households.",
      color: "#EF1746",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064" />
        </svg>
      ),
    },
  ];

  return (
    <section id="programs" className="py-20 md:py-32 bg-[#27282C]">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <motion.div
          className="text-center mb-16 md:mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-[#F99A22] font-semibold uppercase tracking-[0.2em] mb-4 text-sm">What We Do</p>
          <h2 className="font-heading text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Our Focus Areas
          </h2>
          <p className="text-white/60 text-lg md:text-xl max-w-2xl mx-auto px-2">
            We address critical needs across four key pillars to create comprehensive, sustainable change.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {areas.map((area, index) => (
            <motion.div
              key={index}
              className="relative bg-white rounded-2xl p-8 group cursor-pointer overflow-hidden"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
            >
              <div 
                className="absolute top-0 left-0 w-full h-1 transition-transform duration-300 group-hover:scale-x-100"
                style={{ backgroundColor: area.color, transform: 'scaleX(0)' }}
              />
              <motion.div
                className="w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-6 text-white"
                style={{ backgroundColor: area.color }}
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                {area.icon}
              </motion.div>
              <h3 className="font-heading text-xl font-bold text-dark mb-3 text-center">{area.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed text-center">{area.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Programs() {
  const programs = [
    {
      title: "National Food Intervention",
      description: "Distributing millions of bags of rice across Nigeria's 774 local governments to fight hunger.",
      image: images[2],
      category: "Humanitarian",
    },
    {
      title: "Nutrition Programs",
      description: "Targeting 1 million households with comprehensive nutrition support and food fortification.",
      image: images[3],
      category: "Health",
    },
    {
      title: "Education Scholarships",
      description: "Enabling bright students from disadvantaged backgrounds to access quality education.",
      image: images[26],
      category: "Education",
    },
    {
      title: "Polio Eradication",
      description: "Partnership with global organizations to eliminate polio in Nigeria through vaccination.",
      image: images[5],
      category: "Health",
    },
    {
      title: "Youth Empowerment",
      description: "Leadership training and skills development programs for young people across Africa.",
      image: images[6],
      category: "Education",
    },
    {
      title: "Community Livelihoods",
      description: "Supporting entrepreneurship and job creation to build sustainable communities.",
      image: images[7],
      category: "Economic",
    },
  ];

  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <motion.div
          className="text-center mb-16 md:mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-[#007F52] font-semibold uppercase tracking-[0.2em] mb-4 text-sm">Our Initiatives</p>
          <h2 className="font-heading text-3xl md:text-5xl lg:text-6xl font-bold text-dark mb-6">
            Our Programs
          </h2>
          <p className="text-gray-500 text-lg md:text-xl max-w-2xl mx-auto px-2">
            Discover how we are making a difference through our comprehensive programs.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <motion.div
              key={index}
              className="group relative bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -12 }}
            >
              <div className="relative h-56 overflow-hidden">
                <Image 
                  src={program.image} 
                  alt={program.title} 
                  fill 
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 bg-[#007F52] text-white text-xs font-semibold px-3 py-1 rounded-full">
                  {program.category}
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="p-6">
                <h3 className="font-heading text-xl font-bold text-dark mb-3 group-hover:text-[#007F52] transition-colors">{program.title}</h3>
                <p className="text-gray-500 text-sm mb-4 line-clamp-2">{program.description}</p>
                <motion.a
                  href="#"
                  className="inline-flex items-center gap-2 text-[#007F52] font-semibold text-sm"
                  whileHover={{ gap: 4 }}
                >
                  Learn more
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stories() {
  const stories = [
    {
      title: "Family Receives Life-Saving Nutrition",
      excerpt: "How our national food intervention program helped a family of eight survive the hungry season.",
      image: images[45],
      gradient: "from-[#004A87] to-[#007F52]",
    },
    {
      title: "Scholarship Recipient Graduates",
      excerpt: "A young person's journey from ADF scholarship recipient to healthcare professional.",
      image: images[46],
      gradient: "from-[#007F52] to-[#004A87]",
    },
    {
      title: "Community Transforms Through Livelihoods",
      excerpt: "How a small business grant helped a community cooperative grow and support 300 families.",
      image: images[48],
      gradient: "from-[#F99A22] to-[#EF1746]",
    },
  ];

  return (
    <section id="stories" className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <motion.div
          className="text-center mb-16 md:mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-[#EF1746] font-semibold uppercase tracking-[0.2em] mb-4 text-sm">Real Impact</p>
          <h2 className="font-heading text-3xl md:text-5xl lg:text-6xl font-bold text-dark mb-6">
            Impact Stories
          </h2>
          <p className="text-gray-500 text-lg md:text-xl max-w-2xl mx-auto px-2">
            Real stories of transformation from the communities we serve.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stories.map((story, index) => (
            <motion.div
              key={index}
              className="group relative rounded-3xl overflow-hidden"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ y: -12 }}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${story.gradient} opacity-90`} />
              <div className="relative h-[400px] p-6 flex flex-col justify-end">
                <div className="absolute inset-0">
                  <Image 
                    src={story.image} 
                    alt={story.title} 
                    fill 
                    className="object-cover"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-br ${story.gradient} opacity-70`} />
                </div>
                <div className="relative z-10">
                  <h3 className="font-heading text-xl md:text-2xl font-bold text-white mb-3">{story.title}</h3>
                  <p className="text-white/80 text-sm mb-4 line-clamp-3">{story.excerpt}</p>
                  <motion.button
                    className="text-white font-semibold text-sm flex items-center gap-2"
                    whileHover={{ gap: 4 }}
                  >
                    Read Full Story 
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function MediaGallery() {
  const galleryImages = [
    images[33],
    images[34],
    images[35],
    images[36],
    images[37],
    images[38],
    images[39],
    images[40],
    images[41],
    images[42],
    images[43],
    images[44],
  ];

  return (
    <section className="py-20 md:py-32 bg-[#F8F9FA]">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <motion.div
          className="text-center mb-16 md:mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-[#004A87] font-semibold uppercase tracking-[0.2em] mb-4 text-sm">Our Work</p>
          <h2 className="font-heading text-3xl md:text-5xl lg:text-6xl font-bold text-dark mb-6">
            Media Gallery
          </h2>
          <p className="text-gray-500 text-lg md:text-xl max-w-2xl mx-auto px-2">
            Capturing moments of impact, hope, and transformation.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 auto-rows-[180px] md:auto-rows-[240px]">
          {galleryImages.map((img, index) => (
            <motion.div
              key={index}
              className={`relative overflow-hidden rounded-2xl ${index === 0 || index === 4 ? 'row-span-2' : ''} group`}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              whileHover={{ scale: 1.02 }}
            >
              <Image 
                src={img} 
                alt={`Gallery Image ${index + 1}`} 
                fill 
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-white text-sm font-medium">View Image</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Partners() {
  const partners = [
    "Bill & Melinda Gates Foundation",
    "Federal Government of Nigeria",
    "UNICEF",
    "WHO",
    "World Bank",
    "State Governments"
  ];

  return (
    <section className="py-16 bg-white border-y border-gray-100 overflow-hidden">
      <motion.div
        className="text-center mb-12"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="font-heading text-2xl md:text-3xl font-bold text-dark">
          Our Partners
        </h2>
      </motion.div>

      <div className="relative">
        <motion.div
          className="flex gap-16 items-center"
          animate={{
            x: [0, -1000],
          }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 20,
              ease: "linear",
            },
          }}
        >
          {[...partners, ...partners, ...partners].map((partner, index) => (
            <div
              key={index}
              className="flex-shrink-0 px-8 py-4 bg-softgray rounded-lg"
            >
              <p className="text-gray-500 font-semibold whitespace-nowrap">{partner}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section id="contact" className="py-16 md:py-24 bg-gradient-to-r from-[#004A87] via-[#007F52] to-[#007F52] text-white">
      <motion.div
        className="max-w-4xl mx-auto px-4 md:px-6 text-center"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <div className="relative w-16 h-16 md:w-20 md:h-20 mx-auto mb-6 md:mb-8">
          <Image 
            src="/Ngo-logo.png" 
            alt="Aliko Dangote Foundation Logo"
            fill
            className="object-contain"
          />
        </div>
        <h2 className="font-heading text-2xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6">
          Join Us In Creating Change
        </h2>
        <p className="text-base md:text-lg opacity-90 mb-8 md:mb-10 max-w-xl mx-auto px-2">
          Your support helps provide food, healthcare, and education to vulnerable communities across Africa.
          Together, we can build a brighter future for everyone.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center px-4">
          <motion.button
            className="bg-[#EF1746] text-white px-8 md:px-10 py-3 md:py-4 rounded-full font-semibold text-base"
            whileHover={{ scale: 1.05, backgroundColor: "#F99A22" }}
            whileTap={{ scale: 0.98 }}
          >
            Donate Now
          </motion.button>
          <motion.button
            className="border-2 border-white text-white px-8 md:px-10 py-3 md:py-4 rounded-full font-semibold text-base hover:bg-white hover:text-[#004A87] transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            Partner With Us
          </motion.button>
        </div>
      </motion.div>
    </section>
  );
}

function Footer() {
  const links = {
    Programs: ["Nutrition Support", "Education Scholarships", "Polio Eradication", "Food Distribution"],
    Organization: ["About Us", "Board of Trustees", "Careers", "Contact"],
    Resources: ["Annual Reports", "Press Kit", "Media Gallery", "FAQ"],
  };

  return (
    <footer className="bg-dark text-white pt-12 md:pt-16 pb-8">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-10 mb-10 md:mb-12">
          <div className="text-center md:text-left">
            <div className="relative w-16 h-16 mb-4 mx-auto md:mx-0">
              <Image 
                src="/Ngo-logo.png" 
                alt="Aliko Dangote Foundation Logo"
                fill
                className="object-contain"
              />
            </div>
            <h3 className="font-heading text-lg md:text-xl font-bold mb-4">Aliko Dangote Foundation</h3>
            <p className="text-white/70 text-sm leading-relaxed mb-6">
              The largest private foundation in Sub-Saharan Africa, dedicated to enhancing opportunities 
              for social change through investments in health, education, and economic empowerment.
            </p>
            <div className="flex gap-4 justify-center md:justify-start">
              {["facebook", "twitter", "instagram", "linkedin"].map((social) => (
                <motion.a
                  key={social}
                  href="#"
                  className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary transition-colors"
                  whileHover={{ scale: 1.1 }}
                >
                  <span className="text-xs font-bold uppercase">{social[0]}</span>
                </motion.a>
              ))}
            </div>
          </div>

          {Object.entries(links).map(([title, items]) => (
            <div key={title} className="text-center md:text-left">
              <h4 className="font-semibold mb-4">{title}</h4>
              <ul className="space-y-2">
                {items.map((item) => (
                  <li key={item}>
                    <a href="#" className="text-white/70 hover:text-orange text-sm transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/10 pt-6 md:pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/50 text-sm">
            © 2026 Foundation. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-white/50">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <main className="bg-white text-dark">
      <Navbar />
      <Hero />
      <ImpactStats />
      <MissionDivider />
      <Mission />
      <Values />
      <FocusAreas />
      <Programs />
      <Stories />
      <MediaGallery />
      <Partners />
      <CTA />
      <Footer />
      <ScrollToTop />
    </main>
  );
}
