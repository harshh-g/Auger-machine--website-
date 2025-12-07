import { useState, useEffect } from "react";

export default function About() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const phoneNumber = "+919876543210";

  const expertise = [
    { icon: "🏭", title: "Industries Served", value: "Food & Beverage, Pharma, Agriculture" },
    { icon: "🌐", title: "Market Reach", value: "India & Beyond" },
    { icon: "📅", title: "Established", value: "2017" },
    { icon: "👥", title: "Client Base", value: "Hundreds of Satisfied Clients" }
  ];

  const topProducts = [
    "Oil Expeller Machines",
    "Filling Machines",
    "Capping Machines",
    "Labelling Machines",
    "Packaging Systems",
    "Conveyor Systems",
    "Sealing Machines",
    "Complete Production Lines"
  ];

  return (
    <div className="relative overflow-hidden bg-white">
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center overflow-hidden bg-gradient-to-br from-[#111827] via-[#1f2937] to-[#111827]">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-[#F37A1F]/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#F37A1F]/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        </div>

        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-full h-full" style={{
            backgroundImage: 'radial-gradient(circle, #F37A1F 1px, transparent 1px)',
            backgroundSize: '30px 30px'
          }} />
        </div>

        <div className="relative z-10 w-full py-20 px-4 sm:px-6">
          <div className={`max-w-6xl mx-auto text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="mb-6 inline-block">
              <div className="px-6 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20">
                <span className="text-white text-sm font-bold tracking-wider">🏢 ABOUT US</span>
              </div>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6 tracking-tight">
              India's Largest Supplier of
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F37A1F] to-[#ff9f5a]">
                Packing Machines
              </span>
            </h1>

            <p className="text-lg md:text-xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed">
              Founded in 2017, CI Machinery has rapidly emerged as a trusted name in industrial and packaging machinery.
            </p>
          </div>
        </div>
      </section>

      {/* Company Introduction */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <div className="inline-block mb-4 px-6 py-2 bg-gradient-to-r from-[#F37A1F]/10 to-[#ff9f5a]/10 rounded-full border border-[#F37A1F]/20">
                <span className="text-[#F37A1F] text-sm font-bold tracking-wider">📖 WHO WE ARE</span>
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#393939] mb-6 leading-tight">
                A Trusted Name in Industrial Machinery
              </h2>
              <p className="text-[#393939]/80 text-lg mb-4 leading-relaxed">
                Founded in 2017, CI Machinery has rapidly emerged as a trusted name in the field of industrial and packaging machinery. With a strong commitment to innovation, reliability, and customer satisfaction, we specialize in manufacturing, supplying, and exporting high-performance machines that cater to a wide range of industries including food & beverage, pharmaceuticals, agriculture, and consumer goods.
              </p>
              <p className="text-[#393939]/80 text-lg mb-6 leading-relaxed">
                At CI Machinery, we are passionate about engineering solutions that simplify production processes and improve operational efficiency. Since our inception, we have focused on building machines that offer precision, durability, and cutting-edge technology—ensuring our clients achieve consistent and quality output every time.
              </p>
              <a
                href="#contact"
                className="inline-block bg-gradient-to-r from-[#F37A1F] to-[#ff9f5a] text-white px-8 py-4 rounded-full font-bold shadow-lg hover:shadow-[#F37A1F]/50 transition-all transform hover:scale-105"
              >
                Get In Touch →
              </a>
            </div>
            <div className="order-1 md:order-2">
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-[#F37A1F]/20 to-[#ff9f5a]/20 rounded-3xl blur-2xl" />
                <img
                  src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&q=80"
                  alt="CI Machinery facility"
                  className="relative rounded-2xl shadow-2xl w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Expertise Stats */}
      <section className="py-16 bg-gradient-to-b from-[#F5F5F5] to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {expertise.map((item, idx) => (
              <div key={idx} className="text-center p-6 bg-white rounded-2xl shadow-lg border border-[#F37A1F]/10 hover:border-[#F37A1F]/30 transition-all hover:shadow-xl">
                <div className="text-5xl mb-3">{item.icon}</div>
                <div className="text-xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#F37A1F] to-[#ff9f5a] mb-2">
                  {item.value}
                </div>
                <div className="text-[#393939] font-semibold text-sm">{item.title}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Top Products */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <div className="inline-block mb-4 px-6 py-2 bg-gradient-to-r from-[#F37A1F]/10 to-[#ff9f5a]/10 rounded-full border border-[#F37A1F]/20">
              <span className="text-[#F37A1F] text-sm font-bold tracking-wider">⭐ TOP PRODUCTS</span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#393939] mb-4">Our Product Range</h2>
            <p className="text-[#393939]/70 text-lg max-w-3xl mx-auto">
              CI Machinery is India's largest supplier of packing machines, offering a wide range of high-quality products to meet all your packaging needs.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {topProducts.map((product, idx) => (
              <div key={idx} className="bg-gradient-to-br from-white to-[#F37A1F]/5 p-6 rounded-2xl shadow-lg border border-[#F37A1F]/10 hover:border-[#F37A1F]/30 transition-all hover:shadow-xl transform hover:-translate-y-1">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-[#F37A1F] to-[#ff9f5a] rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold">✓</span>
                  </div>
                  <h3 className="text-lg font-bold text-[#393939]">{product}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-[#F5F5F5] to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Vision */}
            <div className="bg-gradient-to-br from-[#F37A1F]/5 to-white p-8 md:p-10 rounded-3xl border border-[#F37A1F]/20 hover:shadow-2xl transition-all">
              <div className="w-16 h-16 bg-gradient-to-r from-[#F37A1F] to-[#ff9f5a] rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <span className="text-3xl">🎯</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-black text-[#393939] mb-4">Our Vision</h3>
              <p className="text-[#393939]/80 leading-relaxed text-lg">
                At CI Machinery, our vision is to become the most trusted global leader in the design and manufacturing of innovative food and packaging machinery. We aim to continuously push the boundaries of technology, quality, and service, providing solutions that empower businesses to grow and thrive. Through our commitment to excellence and customer satisfaction, we aspire to revolutionize the food processing and packaging industries by offering efficient, sustainable, and user-friendly machinery that meets international standards.
              </p>
            </div>

            {/* Mission */}
            <div className="bg-gradient-to-br from-[#ff9f5a]/5 to-white p-8 md:p-10 rounded-3xl border border-[#F37A1F]/20 hover:shadow-2xl transition-all">
              <div className="w-16 h-16 bg-gradient-to-r from-[#F37A1F] to-[#ff9f5a] rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <span className="text-3xl">🚀</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-black text-[#393939] mb-4">Our Mission</h3>
              <p className="text-[#393939]/80 leading-relaxed text-lg">
                Our mission is to design, develop, and deliver world-class food and packaging machinery that exceeds customer expectations. We are dedicated to innovation, quality craftsmanship, and exceptional after-sales service. By integrating the latest technologies, complying with international standards, and focusing on customized solutions, we strive to meet the diverse needs of both domestic and global markets.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Journey */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <div className="inline-block mb-4 px-6 py-2 bg-gradient-to-r from-[#F37A1F]/10 to-[#ff9f5a]/10 rounded-full border border-[#F37A1F]/20">
              <span className="text-[#F37A1F] text-sm font-bold tracking-wider">📈 OUR JOURNEY</span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#393939] mb-4">From Modest Beginnings to Industry Leader</h2>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-white to-[#F37A1F]/5 p-8 md:p-12 rounded-3xl shadow-xl border border-[#F37A1F]/20">
              <p className="text-[#393939]/80 text-lg leading-relaxed mb-6">
                What began as a modest venture in 2017 has today grown into a reputable brand recognized across India and beyond. From the start, our mission has been clear: to deliver quality machinery at competitive prices with a strong after-sales support system.
              </p>
              <p className="text-[#393939]/80 text-lg leading-relaxed">
                Over the years, we have successfully served hundreds of clients, ranging from small startups to large-scale manufacturing units. We are committed to building lasting partnerships with our clients, fostering growth through mutual success. At CI Machinery, we don't just manufacture machines — we create opportunities for businesses to enhance productivity, maintain quality, and achieve operational excellence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-[#F5F5F5] to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <div className="inline-block mb-4 px-6 py-2 bg-gradient-to-r from-[#F37A1F]/10 to-[#ff9f5a]/10 rounded-full border border-[#F37A1F]/20">
              <span className="text-[#F37A1F] text-sm font-bold tracking-wider">⭐ WHY CHOOSE US</span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#393939] mb-4">Your Trusted Machinery Partner</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-[#F37A1F]/5 to-white p-8 rounded-3xl border border-[#F37A1F]/20 hover:shadow-2xl transition-all">
              <div className="w-16 h-16 bg-gradient-to-r from-[#F37A1F] to-[#ff9f5a] rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <span className="text-3xl">💡</span>
              </div>
              <h3 className="text-2xl font-black text-[#393939] mb-3">Innovation & Technology</h3>
              <p className="text-[#393939]/70 leading-relaxed">
                We continuously push the boundaries of technology, integrating the latest advancements to deliver cutting-edge machinery that meets international standards.
              </p>
            </div>

            <div className="bg-gradient-to-br from-[#ff9f5a]/5 to-white p-8 rounded-3xl border border-[#F37A1F]/20 hover:shadow-2xl transition-all">
              <div className="w-16 h-16 bg-gradient-to-r from-[#F37A1F] to-[#ff9f5a] rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <span className="text-3xl">🏆</span>
              </div>
              <h3 className="text-2xl font-black text-[#393939] mb-3">Quality Craftsmanship</h3>
              <p className="text-[#393939]/70 leading-relaxed">
                Our machines offer precision, durability, and cutting-edge technology—ensuring our clients achieve consistent and quality output every time.
              </p>
            </div>

            <div className="bg-gradient-to-br from-[#F37A1F]/5 to-white p-8 rounded-3xl border border-[#F37A1F]/20 hover:shadow-2xl transition-all">
              <div className="w-16 h-16 bg-gradient-to-r from-[#F37A1F] to-[#ff9f5a] rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <span className="text-3xl">🤝</span>
              </div>
              <h3 className="text-2xl font-black text-[#393939] mb-3">After-Sales Support</h3>
              <p className="text-[#393939]/70 leading-relaxed">
                We are dedicated to exceptional after-sales service with a strong support system, building lasting partnerships and fostering mutual success.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-16 md:py-24 bg-gradient-to-br from-[#111827] via-[#1f2937] to-[#111827] overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-full h-full" style={{
            backgroundImage: 'radial-gradient(circle, #F37A1F 1px, transparent 1px)',
            backgroundSize: '30px 30px'
          }} />
        </div>
        
        <div className="absolute top-10 right-10 w-72 h-72 bg-[#F37A1F]/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-10 left-10 w-64 h-64 bg-[#ff9f5a]/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }} />
        
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <div className="text-6xl mb-6">📞</div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white mb-4 leading-tight">
            Ready to Enhance Your Production?
          </h2>
          <p className="text-lg text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed">
            Join hundreds of satisfied clients who trust CI Machinery for their packaging and industrial needs. Let's discuss how we can help you achieve operational excellence.
          </p>
          
          <div className="flex gap-4 justify-center flex-wrap">
            <a
              href={`tel:${phoneNumber}`}
              className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#F37A1F] to-[#ff9f5a] text-white px-10 py-5 rounded-full font-bold shadow-2xl hover:shadow-[#F37A1F]/50 transition-all transform hover:scale-105"
            >
              <span>📞</span> <span>Call Us Now</span>
            </a>
            <a
              href="#contact"
              className="inline-block border-2 border-white text-white px-10 py-5 rounded-full font-bold hover:bg-white/20 backdrop-blur-sm transition-all transform hover:scale-105"
            >
              Get In Touch
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}