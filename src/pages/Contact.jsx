import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Form submission logic here
    alert("Thank you for contacting us! We'll get back to you soon.");
    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: ""
    });
  };

  const contactInfo = {
    address: "Metro Station, Near, Kanpur Rd, behind K. Mehra Clinic, Krishna Nagar, LDA Colony, Lucknow, Uttar Pradesh 226012",
    nearBy: "Near Metro Station",
    phone: "+919876543210",
    email: "info@cimachinery.com",
    availability: "Monday To Saturday",
    hours: "9:00 AM - 6:00 PM"
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#111827] via-[#1f2937] to-[#111827] py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-full h-full" style={{
            backgroundImage: 'radial-gradient(circle, #F37A1F 1px, transparent 1px)',
            backgroundSize: '30px 30px'
          }} />
        </div>
        
        <div className="absolute top-10 right-10 w-72 h-72 bg-[#F37A1F]/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-10 left-10 w-64 h-64 bg-[#ff9f5a]/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }} />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-block mb-4 px-6 py-2 bg-[#F37A1F]/20 backdrop-blur-md rounded-full border border-[#F37A1F]/30">
            <span className="text-[#F37A1F] text-sm font-bold tracking-wider">📧 GET IN TOUCH</span>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-4 leading-tight">
            Contact Us
          </h1>
          <p className="text-lg text-white/90 max-w-2xl mx-auto">
            Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
        </div>
      </section>

      {/* Contact Information Cards */}
      <section className="py-12 md:py-16 -mt-16 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Phone Card */}
            <div className="bg-white rounded-2xl p-8 shadow-xl border border-[#F37A1F]/10 hover:shadow-2xl hover:border-[#F37A1F]/30 transition-all transform hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-br from-[#F37A1F] to-[#ff9f5a] rounded-full flex items-center justify-center mb-6 shadow-lg">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <h3 className="text-xl font-black text-[#393939] mb-2">Call Us</h3>
              <p className="text-[#393939]/70 mb-4">Mon-Sat from 9am to 6pm</p>
              <a href={`tel:${contactInfo.phone}`} className="text-[#F37A1F] font-bold text-lg hover:text-[#ff9f5a] transition-colors">
                {contactInfo.phone}
              </a>
            </div>

            {/* Email Card */}
            <div className="bg-white rounded-2xl p-8 shadow-xl border border-[#F37A1F]/10 hover:shadow-2xl hover:border-[#F37A1F]/30 transition-all transform hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-br from-[#F37A1F] to-[#ff9f5a] rounded-full flex items-center justify-center mb-6 shadow-lg">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-black text-[#393939] mb-2">Email Us</h3>
              <p className="text-[#393939]/70 mb-4">We'll respond within 24 hours</p>
              <a href={`mailto:${contactInfo.email}`} className="text-[#F37A1F] font-bold text-lg hover:text-[#ff9f5a] transition-colors break-all">
                {contactInfo.email}
              </a>
            </div>

            {/* Location Card */}
            <div className="bg-white rounded-2xl p-8 shadow-xl border border-[#F37A1F]/10 hover:shadow-2xl hover:border-[#F37A1F]/30 transition-all transform hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-br from-[#F37A1F] to-[#ff9f5a] rounded-full flex items-center justify-center mb-6 shadow-lg">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-black text-[#393939] mb-2">Visit Us</h3>
              <p className="text-[#393939]/70 mb-4">{contactInfo.nearBy}</p>
              <p className="text-[#393939] font-semibold text-sm">
                Krishna Nagar, LDA Colony<br />Lucknow, Uttar Pradesh
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content - Form and Map */}
      <section className="py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Contact Form */}
            <div className="bg-white rounded-3xl p-8 md:p-10 shadow-xl border border-[#F37A1F]/10">
              <div className="mb-8">
                <h2 className="text-3xl md:text-4xl font-black text-[#393939] mb-3">Send us a message</h2>
                <p className="text-[#393939]/70">Fill out the form below and we'll get back to you as soon as possible.</p>
              </div>

              <div className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-bold text-[#393939] mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-[#F37A1F] focus:outline-none transition-colors"
                    placeholder="John Doe"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="email" className="block text-sm font-bold text-[#393939] mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-[#F37A1F] focus:outline-none transition-colors"
                      placeholder="john@example.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-bold text-[#393939] mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-[#F37A1F] focus:outline-none transition-colors"
                      placeholder="+91 98765 43210"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-bold text-[#393939] mb-2">
                    Subject *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-[#F37A1F] focus:outline-none transition-colors"
                    placeholder="Product Inquiry"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-bold text-[#393939] mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="6"
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-[#F37A1F] focus:outline-none transition-colors resize-none"
                    placeholder="Tell us about your requirements..."
                  />
                </div>

                <button
                  onClick={handleSubmit}
                  className="w-full bg-gradient-to-r from-[#F37A1F] to-[#ff9f5a] text-white py-4 rounded-xl font-bold text-lg shadow-xl hover:shadow-2xl hover:shadow-[#F37A1F]/30 transition-all transform hover:scale-[1.02] active:scale-95"
                >
                  Send Message →
                </button>
              </div>
            </div>

            {/* Location Info & Map */}
            <div className="space-y-6">
              {/* Address Details */}
              <div className="bg-gradient-to-br from-[#F37A1F] to-[#ff9f5a] rounded-3xl p-8 md:p-10 text-white shadow-xl">
                <h2 className="text-3xl font-black mb-6">Visit Our Office</h2>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-2">Address</h3>
                      <p className="text-white/90 leading-relaxed">{contactInfo.address}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-2">Business Hours</h3>
                      <p className="text-white/90 font-semibold">{contactInfo.availability}</p>
                      <p className="text-white/80 text-sm mt-1">{contactInfo.hours}</p>
                      <p className="text-white/70 text-sm mt-1">Closed on Sunday</p>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-white/20">
                    <a
                      href="https://maps.google.com/?q=Metro+Station+Near+Kanpur+Rd+behind+K+Mehra+Clinic+Krishna+Nagar+LDA+Colony+Lucknow+Uttar+Pradesh+226012"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-white text-[#F37A1F] px-6 py-3 rounded-full font-bold hover:bg-white/90 transition-all transform hover:scale-105"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                      </svg>
                      Get Directions
                    </a>
                  </div>
                </div>
              </div>

              {/* Map */}
              <div className="bg-white rounded-3xl overflow-hidden shadow-xl border border-[#F37A1F]/10 h-96">
                <iframe
                  title="CI Machinery Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3559.482!2d80.958!3d26.874!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399bfd991f32b375%3A0x93f0b56f8f2f8d1!2sMetro%20Station%2C%20Near%2C%20Kanpur%20Rd%2C%20behind%20K.%20Mehra%20Clinic%2C%20Krishna%20Nagar%2C%20LDA%20Colony%2C%20Lucknow%2C%20Uttar%20Pradesh%20226012!5e0!3m2!1sen!2sin!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-12 md:py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <div className="inline-block mb-4 px-6 py-2 bg-gradient-to-r from-[#F37A1F]/10 to-[#ff9f5a]/10 rounded-full border border-[#F37A1F]/20">
              <span className="text-[#F37A1F] text-sm font-bold tracking-wider">❓ FAQ</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-[#393939] mb-3">Frequently Asked Questions</h2>
            <p className="text-[#393939]/70">Quick answers to common questions</p>
          </div>

          <div className="space-y-4">
            <FAQItem
              question="What are your business hours?"
              answer="We are open Monday to Saturday from 9:00 AM to 6:00 PM. We are closed on Sundays."
            />
            <FAQItem
              question="Do you offer custom machinery solutions?"
              answer="Yes! We specialize in custom machinery solutions tailored to your specific needs. Contact us to discuss your requirements."
            />
            <FAQItem
              question="What is your delivery time?"
              answer="Delivery time varies based on the product and customization requirements. Standard products typically ship within 7-14 days, while custom solutions may take 3-6 weeks."
            />
            <FAQItem
              question="Do you provide installation and training?"
              answer="Absolutely! We provide complete installation support and comprehensive training for all our machinery to ensure you get the most out of your investment."
            />
            <FAQItem
              question="What warranty do you offer?"
              answer="All our products come with a comprehensive warranty. Warranty terms vary by product - contact us for specific details."
            />
            <FAQItem
              question="Which industries do you serve?"
              answer="We serve a wide range of industries including food & beverage, pharmaceuticals, agriculture, and consumer goods with our industrial and packaging machinery solutions."
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-[#111827] via-[#1f2937] to-[#111827]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="text-5xl mb-6">📞</div>
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4">Ready to Get Started?</h2>
          <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
            Our team is ready to help you find the perfect machinery solution for your business.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <a
              href={`tel:${contactInfo.phone}`}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-[#F37A1F] to-[#ff9f5a] text-white px-8 py-4 rounded-full font-bold text-lg shadow-2xl hover:shadow-[#F37A1F]/50 transition-all transform hover:scale-105"
            >
              <span>📞</span> Call Now
            </a>
            <a
              href={`mailto:${contactInfo.email}`}
              className="inline-flex items-center gap-2 bg-white text-[#F37A1F] px-8 py-4 rounded-full font-bold text-lg shadow-xl hover:bg-gray-50 transition-all transform hover:scale-105"
            >
              <span>✉️</span> Send Email
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

function FAQItem({ question, answer }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-[#F37A1F]/10 overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
      >
        <span className="font-bold text-[#393939] text-lg pr-4">{question}</span>
        <svg
          className={`w-6 h-6 text-[#F37A1F] transform transition-transform flex-shrink-0 ${
            isOpen ? 'rotate-180' : ''
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {isOpen && (
        <div className="px-6 pb-5">
          <p className="text-[#393939]/80 leading-relaxed">{answer}</p>
        </div>
      )}
    </div>
  );
}