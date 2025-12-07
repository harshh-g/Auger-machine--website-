
import { useState, useEffect, useRef, useMemo, useCallback } from "react";
import Bgvideo from '../assets/Bgvideo.mp4'

export default function Home() {
  const [showHeroVideo, setShowHeroVideo] = useState(false);
  const countersRef = useRef(null);
  const [countersActive, setCountersActive] = useState(false);

  useEffect(() => {
    const handleResize = () => setShowHeroVideo(window.innerWidth >= 640);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (!countersRef.current) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.25) {
            setCountersActive(true);
            obs.disconnect();
          }
        });
      },
      { threshold: [0, 0.25, 0.5] }
    );
    obs.observe(countersRef.current);
    return () => obs.disconnect();
  }, []);

  const phoneNumber = "+919876543210";

  const heroFeatures = useMemo(() => [
    { icon: "👥", text: "500+ Clients", subtext: "Trusted Worldwide" },
    { icon: "⚡", text: "Heavy-Duty", subtext: "Built to Last" },
    { icon: "🔧", text: "24/7 Support", subtext: "Always Here" },
    { icon: "✓", text: "98% Rating", subtext: "Customer Satisfaction" }
  ], []);

  return (
    <div className="relative overflow-hidden bg-white">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden" id="home">
        {showHeroVideo ? (
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
            poster="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1600 900'%3E%3Crect fill='%23111827' width='1600' height='900'/%3E%3C/svg%3E"
          >
            <source src={Bgvideo} type="video/mp4" />
          </video>
        ) : (
          <div
            className="absolute inset-0 bg-center bg-cover"
            style={{
              backgroundImage: "url('https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&q=60')",
            }}
            aria-hidden="true"
          />
        )}

        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />

        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-10 sm:top-20 left-5 sm:left-10 w-48 sm:w-72 h-48 sm:h-72 bg-[#F37A1F]/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-10 sm:bottom-20 right-5 sm:right-10 w-64 sm:w-96 h-64 sm:h-96 bg-[#F37A1F]/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        </div>

        <div className="relative z-10 w-full py-20 sm:py-24 md:py-32 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto text-center">
            <div className="mb-4 sm:mb-6 inline-block">
              <div className="px-4 sm:px-6 py-1.5 sm:py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20">
                <span className="text-white text-xs sm:text-sm font-bold tracking-wider">🏆 Industry Leading Equipment</span>
              </div>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-4 sm:mb-6 md:mb-8 tracking-tight px-2">
              POWERFUL AUGER
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F37A1F] to-[#ff9f5a]">
                MACHINES
              </span>
            </h1>

            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-white/90 mb-6 sm:mb-8 md:mb-12 max-w-3xl mx-auto leading-relaxed px-4">
              Industry-leading earth drilling equipment designed for precision, power, and reliability in the toughest conditions.
            </p>

            <div className="flex gap-3 sm:gap-4 md:gap-5 justify-center flex-wrap px-4">
              <a
                href="#products"
                className="inline-block bg-gradient-to-r from-[#F37A1F] to-[#ff9f5a] text-white px-6 sm:px-8 md:px-12 py-3 sm:py-4 md:py-5 rounded-full font-bold text-sm sm:text-base shadow-2xl hover:shadow-[#F37A1F]/50 transition-all transform hover:scale-[1.05] active:scale-95"
              >
                Explore Products →
              </a>
              <a
                href={`tel:${phoneNumber}`}
                className="inline-flex items-center justify-center gap-2 border-2 border-white text-white px-6 sm:px-8 md:px-12 py-3 sm:py-4 md:py-5 rounded-full font-bold text-sm sm:text-base hover:bg-white hover:text-[#F37A1F] backdrop-blur-sm transition-all transform hover:scale-[1.05] active:scale-95"
              >
                <span>📞</span> <span>Call Now</span>
              </a>
            </div>

            <div className="mt-8 sm:mt-10 md:mt-14 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto px-4">
              {heroFeatures.map((item, idx) => (
                <div key={idx} className="bg-white/10 backdrop-blur-md rounded-xl sm:rounded-2xl p-3 sm:p-4 border border-white/20 hover:bg-white/20 transition-all">
                  <div className="text-xl sm:text-2xl mb-1">{item.icon}</div>
                  <div className="text-white font-bold text-xs sm:text-sm">{item.text}</div>
                  <div className="text-white/70 text-xs">{item.subtext}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="hidden sm:block absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-white/70 rounded-full animate-pulse" />
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="relative py-12 sm:py-16 md:py-24 bg-gradient-to-b from-[#FEFEFE] to-[#F5F5F5]" id="products">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8 sm:mb-10 md:mb-16">
            <div className="inline-block mb-3 sm:mb-4 px-4 sm:px-6 py-1.5 sm:py-2 bg-gradient-to-r from-[#F37A1F]/10 to-[#ff9f5a]/10 rounded-full border border-[#F37A1F]/20">
              <span className="text-[#F37A1F] text-xs sm:text-sm font-bold tracking-wider">⭐ BEST SELLERS</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-[#393939] mb-2 sm:mb-3 tracking-tight px-4">
              Top Products
            </h2>
            <p className="text-xs sm:text-sm md:text-base text-[#393939]/70 px-4">Hover to see them in action</p>
          </div>

          <ProductSlider phoneNumber={phoneNumber} />
        </div>
      </section>

      {/* Enhanced CTA Banner */}
      <section className="relative py-12 sm:py-16 md:py-24 bg-gradient-to-br from-[#111827] via-[#1f2937] to-[#111827] overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-full h-full" style={{
            backgroundImage: 'radial-gradient(circle, #F37A1F 1px, transparent 1px)',
            backgroundSize: '30px 30px'
          }} />
        </div>
        
        <div className="absolute top-10 right-10 w-72 h-72 bg-[#F37A1F]/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-10 left-10 w-64 h-64 bg-[#ff9f5a]/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }} />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-block mb-4 sm:mb-6 px-4 sm:px-6 py-1.5 sm:py-2 bg-[#F37A1F]/20 backdrop-blur-md rounded-full border border-[#F37A1F]/30">
            <span className="text-[#F37A1F] text-xs sm:text-sm font-bold tracking-wider">🎯 CUSTOM SOLUTIONS</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-white mb-3 sm:mb-4 px-4 leading-tight">
            Need Custom Solutions?
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-white/90 mb-6 sm:mb-8 max-w-3xl mx-auto leading-relaxed px-4">
            We offer customized auger machines tailored to your specific requirements. From small-scale projects to industrial operations, we've got you covered.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 max-w-5xl mx-auto mb-8 sm:mb-10 px-4">
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/10 transition-all">
              <div className="text-4xl mb-3">🛠️</div>
              <h3 className="text-white font-bold text-lg mb-2">Custom Design</h3>
              <p className="text-white/70 text-sm">Tailored to your exact specifications</p>
            </div>
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/10 transition-all">
              <div className="text-4xl mb-3">🚚</div>
              <h3 className="text-white font-bold text-lg mb-2">Fast Delivery</h3>
              <p className="text-white/70 text-sm">Quick turnaround on all orders</p>
            </div>
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/10 transition-all">
              <div className="text-4xl mb-3">💯</div>
              <h3 className="text-white font-bold text-lg mb-2">Quality Assured</h3>
              <p className="text-white/70 text-sm">100% satisfaction guarantee</p>
            </div>
          </div>
          
          <div className="flex gap-3 sm:gap-4 justify-center flex-wrap px-4">
            <a
              href="#products"
              className="inline-block bg-gradient-to-r from-[#F37A1F] to-[#ff9f5a] text-white px-6 sm:px-10 md:px-14 py-3 sm:py-4 md:py-5 text-sm sm:text-base rounded-full font-bold shadow-2xl hover:shadow-[#F37A1F]/50 transition-all transform hover:scale-[1.05] active:scale-95"
            >
              View All Products
            </a>
            <a
              href={`tel:${phoneNumber}`}
              className="inline-flex items-center justify-center gap-2 bg-white text-[#F37A1F] px-6 sm:px-10 md:px-14 py-3 sm:py-4 md:py-5 text-sm sm:text-base rounded-full font-bold shadow-xl hover:bg-[#FEFEFE] transition-all transform hover:scale-[1.05] active:scale-95"
            >
              <span>📞</span> <span>Get Quote</span>
            </a>
          </div>
        </div>
      </section>

      {/* Counter Section */}
      <section ref={countersRef} className="py-10 sm:py-12 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            <CounterItem number="500+" label="Happy Clients" active={countersActive} />
            <CounterItem number="1,200+" label="Projects Completed" active={countersActive} />
            <CounterItem number="15+" label="Years Experience" active={countersActive} />
            <CounterItem number="98%" label="Customer Satisfaction" active={countersActive} />
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-10 sm:py-12 md:py-24 bg-gradient-to-b from-[#F5F5F5] to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-6 sm:mb-8 md:mb-16">
            <div className="inline-block mb-3 sm:mb-4 px-4 sm:px-6 py-1.5 sm:py-2 bg-gradient-to-r from-[#F37A1F]/10 to-[#ff9f5a]/10 rounded-full border border-[#F37A1F]/20">
              <span className="text-[#F37A1F] text-xs sm:text-sm font-bold tracking-wider">💬 TESTIMONIALS</span>
            </div>
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-black text-[#393939] mb-2 sm:mb-3 px-4">What Our Clients Say</h2>
            <p className="text-xs sm:text-sm md:text-base text-[#393939]/70 px-4">Real feedback from real customers</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            <TestimonialCard
              name="John Smith"
              role="Construction Manager"
              text="The auger machine exceeded our expectations. Powerful, reliable, and built to last. Best investment we've made for our construction business."
              rating={5}
            />
            <TestimonialCard
              name="Sarah Johnson"
              role="Project Director"
              text="Outstanding performance and excellent customer service. The team helped us choose the perfect machine for our needs. Highly recommend!"
              rating={5}
            />
            <TestimonialCard
              name="Mike Davis"
              role="Contractor"
              text="We've been using Auger Machine products for 3 years now. Durable, efficient, and the after-sales support is exceptional."
              rating={5}
            />
          </div>
        </div>
      </section>

      {/* Enhanced CTA */}
      <section className="relative py-12 sm:py-16 md:py-24 bg-white" id="contact">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="relative bg-gradient-to-br from-[#F37A1F] via-[#ff8c3a] to-[#F37A1F] rounded-2xl sm:rounded-3xl p-8 sm:p-10 md:p-16 shadow-2xl overflow-hidden">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 right-0 w-48 sm:w-64 h-48 sm:h-64 bg-white rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-48 sm:w-64 h-48 sm:h-64 bg-white rounded-full blur-3xl" />
            </div>
            
            <div className="relative z-10 text-center">
              <div className="text-6xl mb-4">🚀</div>
              <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-black text-white mb-3 sm:mb-4 leading-tight">Ready to Power Up Your Projects?</h3>
              <p className="text-xs sm:text-sm md:text-base text-white/95 mb-6 sm:mb-8 max-w-2xl mx-auto leading-relaxed">
                Get in touch with our team today and discover the perfect auger machine for your needs. We're here to help you succeed.
              </p>
              <div className="flex gap-3 sm:gap-4 justify-center flex-wrap">
                <a
                  href={`tel:${phoneNumber}`}
                  className="inline-flex items-center justify-center gap-2 bg-white text-[#F37A1F] px-6 sm:px-8 md:px-12 py-3 sm:py-4 md:py-5 text-sm sm:text-base rounded-full font-bold hover:bg-[#FEFEFE] transition-all transform hover:scale-[1.05] active:scale-95 shadow-xl"
                >
                  <span>📞</span> <span>Call Us Now</span>
                </a>
                <a
                  href="#products"
                  className="inline-block border-2 border-white text-white px-6 sm:px-8 md:px-12 py-3 sm:py-4 md:py-5 text-sm sm:text-base rounded-full font-bold hover:bg-white/20 backdrop-blur-sm transition-all transform hover:scale-[1.05] active:scale-95"
                >
                  Browse Catalog
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* Enhanced Product Slider with Auto-Slide */
const ProductSlider = ({ phoneNumber }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovering, setIsHovering] = useState(false);
  const sliderRef = useRef(null);

  const products = useMemo(() => [
    {
      title: "Oil Expeller Machine",
      description: "Professional Grade",
      price: "$12,999",
      image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=600&q=70",
      videoUrl: "https://www.youtube.com/embed/P5i9jXP90_k",
      badge: "Popular",
    },
    {
      title: "Filling Machine",
      description: "Versatile & Powerful",
      price: "$8,499",
      image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=600&q=70",
      videoUrl: "https://www.youtube.com/embed/Awbwvxl1aa4",
      badge: "Best Value",
    },
    {
      title: "Capping Machine",
      description: "Maximum Performance",
      price: "$18,999",
      image: "https://images.unsplash.com/photo-1590859808308-3d2d9c515b1a?w=600&q=70",
      videoUrl: "https://www.youtube.com/embed/ISmlVHBd0R4",
      badge: "Premium",
    },
    {
      title: "Labelling Machine",
      description: "High Precision",
      price: "$15,499",
      image: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=600&q=70",
      videoUrl: "https://www.youtube.com/embed/TOnz73y6b7Y",
      badge: "New",
    },
    {
      title: "Packaging Machine",
      description: "Industrial Grade",
      price: "$22,999",
      image: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=600&q=70",
      videoUrl: "https://www.youtube.com/embed/P5i9jXP90_k",
      badge: "Hot",
    },
    {
      title: "Sealing Machine",
      description: "Advanced Technology",
      price: "$11,499",
      image: "https://images.unsplash.com/photo-1615811361523-6bd03d7748e7?w=600&q=70",
      videoUrl: "https://www.youtube.com/embed/Awbwvxl1aa4",
      badge: "Trending",
    },
    {
      title: "Conveyor System",
      description: "Heavy Duty",
      price: "$16,999",
      image: "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=600&q=70",
      videoUrl: "https://www.youtube.com/embed/ISmlVHBd0R4",
      badge: "Featured",
    },
    {
      title: "Mixing Machine",
      description: "Commercial Grade",
      price: "$13,499",
      image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=600&q=70",
      videoUrl: "https://www.youtube.com/embed/TOnz73y6b7Y",
      badge: "Popular",
    },
  ], []);

  // Auto-slide effect - stops when hovering
  useEffect(() => {
    if (isHovering) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % products.length);
    }, 3000);
    
    return () => clearInterval(interval);
  }, [products.length, isHovering]);

  const goToSlide = useCallback((index) => {
    setCurrentIndex(index);
  }, []);

  const goToPrevious = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + products.length) % products.length);
  }, [products.length]);

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % products.length);
  }, [products.length]);

  return (
    <div 
      className="relative"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      ref={sliderRef}
    >
      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-700 ease-in-out"
          style={{
            transform: `translateX(-${currentIndex * (100 / 3)}%)`,
          }}
        >
          {products.map((product, index) => (
            <div key={index} className="flex-shrink-0 w-full md:w-1/2 lg:w-1/3 px-3 py-4">
              <ProductCard {...product} phoneNumber={phoneNumber} />
            </div>
          ))}
        </div>
      </div>

      <button 
        onClick={goToPrevious} 
        aria-label="Previous" 
        className="absolute left-2 top-1/2 -translate-y-1/2 bg-white hover:bg-[#F37A1F] hover:text-white text-[#393939] p-3 md:p-4 rounded-full shadow-xl transition-all z-10 opacity-0 group-hover:opacity-100"
      >
        <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <button 
        onClick={goToNext} 
        aria-label="Next" 
        className="absolute right-2 top-1/2 -translate-y-1/2 bg-white hover:bg-[#F37A1F] hover:text-white text-[#393939] p-3 md:p-4 rounded-full shadow-xl transition-all z-10 opacity-0 group-hover:opacity-100"
      >
        <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      <div className="flex justify-center gap-2 mt-6">
        {products.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
            className={`transition-all duration-300 rounded-full ${
              index === currentIndex 
                ? "bg-[#F37A1F] w-8 h-3" 
                : "bg-[#D0D0C4] w-3 h-3 hover:bg-[#F37A1F]/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

/* Product Card with Hover Video */
const ProductCard = ({ title, description, price, image, videoUrl, badge, phoneNumber }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    setIsTouchDevice('ontouchstart' in window);
  }, []);

  const handleMouseEnter = useCallback(() => {
    if (!isTouchDevice) setIsHovered(true);
  }, [isTouchDevice]);

  const handleMouseLeave = useCallback(() => {
    if (!isTouchDevice) setIsHovered(false);
  }, [isTouchDevice]);

  const handleTouchStart = useCallback(() => {
    setIsHovered(prev => !prev);
  }, []);

  return (
    <div
      className="group relative bg-white rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-[1.02] border border-[#F37A1F]/10"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onTouchStart={isTouchDevice ? handleTouchStart : undefined}
    >
      {badge && (
        <div className="absolute top-3 sm:top-4 right-3 sm:right-4 z-20 px-3 sm:px-4 py-1 sm:py-1.5 bg-gradient-to-r from-[#F37A1F] to-[#ff9f5a] rounded-full text-xs font-bold text-white shadow-lg">
          {badge}
        </div>
      )}

      <div className="relative h-48 md:h-64 overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
        <img
          loading="lazy"
          src={image}
          alt={title}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
            isHovered ? 'opacity-0' : 'opacity-100'
          }`}
        />

        {isHovered && (
          <iframe
            title={`${title} video`}
            src={`${videoUrl}?autoplay=1&mute=1&rel=0&controls=1`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 w-full h-full object-cover"
            loading="lazy"
          />
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        
        {!isHovered && (
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/20">
            <div className="bg-white/90 rounded-full p-4 shadow-xl">
              <svg className="w-8 h-8 text-[#F37A1F]" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </div>
        )}
      </div>

      <div className="p-5 md:p-6">
        <div className="flex items-start justify-between mb-2">
          <div className="flex-1">
            <p className="text-[#F37A1F] text-xs sm:text-sm font-bold mb-1 tracking-wider uppercase">{description}</p>
            <h3 className="text-lg md:text-xl font-black text-[#393939] mb-2 leading-tight">{title}</h3>
          </div>
        </div>
        
        <div className="flex items-center justify-between mb-4">
          <p className="text-2xl md:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#F37A1F] to-[#ff9f5a]">
            {price}
          </p>
          <div className="flex items-center gap-1 text-[#F37A1F] text-sm">
            <span>★★★★★</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button className="bg-gradient-to-r from-[#F37A1F] to-[#ff9f5a] text-white py-3 rounded-xl font-semibold hover:shadow-lg hover:shadow-[#F37A1F]/30 transition-all transform hover:scale-[1.02]">
            View Details
          </button>
          <a
            href={`tel:${phoneNumber}`}
            className="bg-[#393939] text-white py-3 rounded-xl font-semibold hover:bg-[#F37A1F] transition-all transform hover:scale-[1.02] flex items-center justify-center gap-2"
          >
            <span className="text-lg">📞</span>
            <span className="hidden sm:inline">Call</span>
          </a>
        </div>
      </div>
    </div>
  );
}

/* Counter Item */
function CounterItem({ number, label, active }) {
  const [display, setDisplay] = useState(() => {
    const m = String(number).match(/[\d,]+/);
    return m ? "0" + (String(number).replace(m[0], "")) : String(number);
  });

  useEffect(() => {
    if (!active) return;
    const full = String(number);
    const match = full.match(/([\d,]+)/);
    const numericPart = match ? match[1] : null;
    if (!numericPart) {
      setDisplay(full);
      return;
    }

    const suffix = full.replace(numericPart, "");
    const target = parseInt(numericPart.replace(/,/g, ""), 10);
    if (isNaN(target)) {
      setDisplay(full);
      return;
    }

    const duration = 1200;
    const start = performance.now();
    const formatter = new Intl.NumberFormat();
    let rafId;

    const tick = (now) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - (1 - t) * (1 - t);
      const current = Math.round(target * eased);

      const formatted = suffix.includes("%")
        ? `${current}${suffix}`
        : `${formatter.format(current)}${suffix}`;

      setDisplay(formatted);

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        const finalDisplay = suffix.includes("%")
          ? `${target}${suffix}`
          : `${formatter.format(target)}${suffix}`;
        setDisplay(finalDisplay);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [active, number]);

  return (
    <div className="text-center p-6 md:p-8 bg-gradient-to-br from-[#F37A1F]/5 via-[#ff9f5a]/5 to-transparent rounded-2xl border border-[#F37A1F]/20 hover:border-[#F37A1F]/40 transition-all hover:shadow-lg">
      <div className="text-3xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#F37A1F] to-[#ff9f5a] mb-2">
        {display}
      </div>
      <div className="text-base md:text-lg font-semibold text-[#393939]">{label}</div>
    </div>
  );
}

/* Testimonial Card */
function TestimonialCard({ name, role, text, rating }) {
  return (
    <div className="bg-white p-6 md:p-8 rounded-3xl shadow-lg border border-[#F37A1F]/10 hover:shadow-2xl hover:border-[#F37A1F]/30 transition-all duration-300 transform hover:-translate-y-2">
      <div className="flex gap-1 text-[#F37A1F] text-xl mb-4">
        {[...Array(rating)].map((_, i) => <span key={i}>★</span>)}
      </div>
      <p className="text-[#393939]/80 mb-6 leading-relaxed italic text-base">"{text}"</p>
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 md:w-14 md:h-14 bg-gradient-to-br from-[#F37A1F] to-[#ff9f5a] rounded-full flex items-center justify-center text-white font-bold text-lg md:text-xl shadow-lg">
          {name.charAt(0)}
        </div>
        <div>
          <div className="font-bold text-[#393939] text-lg">{name}</div>
          <div className="text-sm text-[#393939]/60">{role}</div>
        </div>
      </div>
    </div>
  );
}