import { Link, useParams, useNavigate } from "react-router-dom";
import { useMemo } from "react";

const MENU = [
  {
    category: "Oil Expeller Machine",
    slug: "oil-expeller",
    description:
      "Industrial and commercial oil expeller machines for high-efficiency oil extraction. Suitable for seeds, nuts and other oil-bearing materials.",
    sub: [
      { title: "Cold Press Oil Machine", slug: "cold-press-oil-machine", desc: "Low-heat extraction for preserving nutrients & flavour." },
      { title: "Mustard Oil Machine", slug: "mustard-oil-machine", desc: "Tailored for mustard seed with optimized screw geometry." },
      { title: "Shrink Tunnel Machine", slug: "shrink-tunnel-machine", desc: "Post-packaging shrink tunnel for finishing and packaging." },
    ],
  },
  {
    category: "Filling Machine",
    slug: "filling-machine",
    description:
      "Automated filling solutions for liquids, pastes, powders and granular products. High speed, accuracy and easy changeover.",
    sub: [
      { title: "Liquid Filling Machine", slug: "liquid-filling-machine", desc: "Precision pumps & nozzles for liquids of varying viscosity." },
      { title: "Bottle Filling Machine", slug: "bottle-filling-machine", desc: "Linear & rotary bottle fillers for glass & plastic bottles." },
      { title: "Water Filling Machine", slug: "water-filling-machine", desc: "High-speed water fillers with CIP-compatible design." },
      { title: "Pouch Filling", slug: "pouch-filling", desc: "Form-fill-seal and pre-made pouch fillers for flexible packaging." },
      { title: "Auger Filling Machine", slug: "auger-filling-machine", desc: "Best for powdered products — consistent dosage with auger metering." },
    ],
  },
  {
    category: "Labelling Machine",
    slug: "labelling-machine",
    description:
      "Labeling systems for branding, barcodes and tamper-evident labels. Options for wrap-around, top, bottom and sleeve labelling.",
    sub: [
      { title: "Label Printer Machine", slug: "label-printer-machine", desc: "Direct thermal & thermal transfer label printers." },
      { title: "Bottle Labelling Machine", slug: "bottle-labelling-machine", desc: "Wrap-around & front/back labelling for bottles." },
      { title: "Sticker Labelling Machine", slug: "sticker-labelling-machine", desc: "High-speed application of pre-printed sticker labels." },
    ],
  },
  {
    category: "Capping Machine",
    slug: "capping-machine",
    description:
      "Reliable capping and sealing solutions for closures — torque control, high throughput and changeover simplicity.",
    sub: [
      { title: "Bottle Cap Sealing Machine", slug: "bottle-cap-sealing-machine", desc: "Heat or induction sealing for tamper-evident closure." },
      { title: "Bottle Capping Machine", slug: "bottle-capping-machine", desc: "Automated capping with torque control for consistent sealing." },
      { title: "Water Bottle Capping Machine", slug: "water-bottle-capping-machine", desc: "Specifically tuned for high-speed water bottling lines." },
      { title: "Cap Sealing Machine", slug: "cap-sealing-machine", desc: "Versatile cap sealing for multiple cap types and shapes." },
    ],
  },
];

function CategoryCard({ cat, onOpen }) {
  return (
    <div className="group relative bg-white rounded-2xl p-6 lg:p-8 border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-1">
      <div className="flex flex-col h-full">
        <div className="flex items-start gap-4 mb-6">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#F37A1F] to-[#ff9f5a] text-white flex items-center justify-center font-black text-xl shadow-lg group-hover:scale-110 transition-transform duration-300">
            {cat.category.split(" ").slice(0,2).map(s => s[0]).join('')}
          </div>
          <div className="flex-1">
            <h3 className="text-xl lg:text-2xl font-black text-gray-900 mb-2 group-hover:text-[#F37A1F] transition-colors">
              {cat.category}
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">{cat.description}</p>
          </div>
        </div>

        <div className="flex-1">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-gray-500 uppercase tracking-wide">Subcategories</span>
            <span className="text-xs text-gray-400">{cat.sub.length} types</span>
          </div>
          <div className="space-y-2">
            {cat.sub.slice(0, 3).map((s) => (
              <Link
                key={s.slug}
                to={`/product/${cat.slug}/${s.slug}`}
                className="flex items-center justify-between p-3 rounded-xl bg-gray-50 hover:bg-[#F37A1F]/5 hover:border-[#F37A1F]/20 border border-transparent transition-all duration-300 group/sub"
              >
                <span className="text-sm font-medium text-gray-700 group-hover/sub:text-[#F37A1F]">{s.title}</span>
                <svg className="w-4 h-4 text-gray-400 group-hover/sub:text-[#F37A1F] group-hover/sub:translate-x-1 transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            ))}
            {cat.sub.length > 3 && (
              <button
                onClick={() => onOpen(cat.slug)}
                className="w-full text-sm text-[#F37A1F] font-semibold py-2 hover:underline"
              >
                +{cat.sub.length - 3} more
              </button>
            )}
          </div>
        </div>

        <button
          onClick={() => onOpen(cat.slug)}
          className="mt-6 w-full py-3 px-4 bg-gradient-to-r from-[#F37A1F] to-[#ff9f5a] text-white font-bold rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-300"
        >
          View All Products
        </button>
      </div>
    </div>
  );
}

function SubCategoryCard({ catSlug, sub }) {
  return (
    <Link
      to={`/product/${catSlug}/${sub.slug}`}
      className="group block bg-white rounded-2xl p-5 border border-gray-100 hover:border-[#F37A1F]/30 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
    >
      <div className="flex items-start gap-4">
        <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#F37A1F]/10 to-[#ff9f5a]/10 flex items-center justify-center text-[#F37A1F] font-bold text-lg group-hover:scale-110 transition-transform">
          {sub.title.split(" ").slice(0,2).map(s => s[0]).join("")}
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="font-bold text-base text-gray-900 mb-1 group-hover:text-[#F37A1F] transition-colors">
            {sub.title}
          </h4>
          <p className="text-xs text-gray-600 leading-relaxed line-clamp-2">{sub.desc}</p>
        </div>
        <svg className="w-5 h-5 text-gray-400 group-hover:text-[#F37A1F] group-hover:translate-x-1 transition-all flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </div>
    </Link>
  );
}

function ProductCard({ title, price, image }) {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl border border-gray-100 transition-all duration-500 hover:-translate-y-2">
      <div className="relative h-56 bg-gradient-to-br from-gray-100 to-gray-50 overflow-hidden">
        <img 
          loading="lazy" 
          alt={title} 
          src={image} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>
      <div className="p-5">
        <h4 className="font-bold text-base text-gray-900 mb-2 line-clamp-2">{title}</h4>
        <p className="text-sm text-gray-600 mb-4">Starting from <span className="text-[#F37A1F] font-bold text-lg">{price}</span></p>
        <button className="w-full bg-gradient-to-r from-[#F37A1F] to-[#ff9f5a] text-white px-4 py-3 rounded-xl font-bold text-sm hover:shadow-lg hover:scale-105 transition-all duration-300">
          Contact Sales
        </button>
      </div>
    </div>
  );
}

export default function ProductPage() {
  const { category, sub } = useParams();
  const navigate = useNavigate();

  const activeCategory = useMemo(() => MENU.find((m) => m.slug === category), [category]);

  const sampleProducts = useMemo(() => {
    const base = [
      { title: "Standard Model", price: "$8,999", image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&q=70" },
      { title: "Pro Model", price: "$12,499", image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=800&q=70" },
      { title: "Industrial Model", price: "$18,999", image: "https://images.unsplash.com/photo-1590859808308-3d2d9c515b1a?w=800&q=70" },
      { title: "Heavy Duty Model", price: "$24,999", image: "https://images.unsplash.com/photo-1565043666747-69f6646db940?w=800&q=70" },
      { title: "Compact Model", price: "$6,499", image: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=800&q=70" },
      { title: "Premium Model", price: "$32,999", image: "https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?w=800&q=70" },
    ];
    return base.map((p) => ({
      ...p, 
      title: `${p.title}${category ? ` - ${activeCategory?.category || ''}` : ""}`
    }));
  }, [category, activeCategory]);

  // INDEX: Show all categories
  if (!category) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-orange-50/30 pt-16">
        {/* Hero Section */}
        <div className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-[#F37A1F]/20 text-white py-20 lg:py-32 overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-20 left-20 w-72 h-72 bg-[#F37A1F] rounded-full blur-3xl"></div>
            <div className="absolute bottom-20 right-20 w-96 h-96 bg-orange-400 rounded-full blur-3xl"></div>
          </div>
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-block mb-6 px-5 py-2 rounded-full bg-[#F37A1F]/20 border border-[#F37A1F]/30 backdrop-blur-sm">
              <span className="text-[#F37A1F] font-black text-sm uppercase tracking-wider">Our Products</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-6 leading-tight">
              Industrial Machinery <br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F37A1F] to-orange-400">Built for Excellence</span>
            </h1>
            <p className="text-lg lg:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Explore our comprehensive range of manufacturing equipment designed for precision, reliability, and performance.
            </p>
          </div>
        </div>

        {/* Categories Grid */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
            {MENU.map((cat) => (
              <CategoryCard key={cat.slug} cat={cat} onOpen={(slug) => navigate(`/product/${slug}`)} />
            ))}
          </div>

          {/* CTA Section */}
          <div className="mt-20 bg-gradient-to-br from-[#F37A1F] to-[#ff9f5a] rounded-3xl p-8 lg:p-12 text-white text-center shadow-2xl">
            <h2 className="text-3xl lg:text-4xl font-black mb-4">Need Custom Solutions?</h2>
            <p className="text-lg mb-8 text-white/90 max-w-2xl mx-auto">
              Our engineering team can design and manufacture equipment tailored to your specific requirements.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="px-8 py-4 bg-white text-[#F37A1F] font-bold rounded-xl hover:bg-gray-100 transition-all hover:scale-105 shadow-lg">
                Request Quote
              </Link>
              <Link to="/about" className="px-8 py-4 bg-white/10 backdrop-blur-sm border-2 border-white text-white font-bold rounded-xl hover:bg-white/20 transition-all">
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Category not found
  if (category && !activeCategory) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <div className="text-center max-w-md">
          <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-12 h-12 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h2 className="text-2xl font-black text-gray-900 mb-3">Category Not Found</h2>
          <p className="text-gray-600 mb-6">The category you're looking for doesn't exist.</p>
          <Link to="/product" className="inline-block px-6 py-3 bg-[#F37A1F] text-white font-bold rounded-xl hover:bg-[#d66a19] transition-all">
            Back to Products
          </Link>
        </div>
      </div>
    );
  }

  // SUBCATEGORY VIEW
  if (category && sub) {
    const activeSub = activeCategory.sub.find((s) => s.slug === sub);
    if (!activeSub) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 pt-16">
          <div className="text-center max-w-md">
            <h2 className="text-2xl font-black text-gray-900 mb-3">Subcategory Not Found</h2>
            <Link to={`/product/${category}`} className="inline-block px-6 py-3 bg-[#F37A1F] text-white font-bold rounded-xl">
              Back to {activeCategory.category}
            </Link>
          </div>
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-orange-50/20 pt-16">
        {/* Breadcrumb Header */}
        <div className="bg-white border-b border-gray-200 py-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
              <Link to="/product" className="hover:text-[#F37A1F] transition-colors">Products</Link>
              <span>/</span>
              <Link to={`/product/${category}`} className="hover:text-[#F37A1F] transition-colors">{activeCategory.category}</Link>
              <span>/</span>
              <span className="text-gray-900 font-semibold">{activeSub.title}</span>
            </div>
          </div>
        </div>

        {/* Hero Section */}
        <div className="bg-gradient-to-br from-gray-900 to-gray-800 text-white py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row items-start gap-6">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#F37A1F] to-[#ff9f5a] flex items-center justify-center font-black text-2xl shadow-2xl flex-shrink-0">
                {activeSub.title.split(" ").slice(0,2).map(s => s[0]).join('')}
              </div>
              <div className="flex-1">
                <h1 className="text-3xl lg:text-5xl font-black mb-4">{activeSub.title}</h1>
                <p className="text-lg text-gray-300 leading-relaxed max-w-3xl">{activeSub.desc}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl lg:text-3xl font-black text-gray-900">Featured Products</h2>
            <span className="text-sm text-gray-500">{sampleProducts.length} models</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {sampleProducts.map((p, i) => <ProductCard key={i} {...p} />)}
          </div>

          {/* Features Section */}
          <div className="mt-16 bg-white rounded-3xl p-8 lg:p-12 border border-gray-100 shadow-lg">
            <h3 className="text-2xl font-black text-gray-900 mb-6">Why Choose Our {activeSub.title}?</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#F37A1F]/10 flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-[#F37A1F]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">High Precision</h4>
                  <p className="text-sm text-gray-600">Consistent accuracy and repeatability for quality output.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#F37A1F]/10 flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-[#F37A1F]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Robust Build</h4>
                  <p className="text-sm text-gray-600">Built to last with minimal maintenance requirements.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#F37A1F]/10 flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-[#F37A1F]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Full Support</h4>
                  <p className="text-sm text-gray-600">Comprehensive after-sales service and customization.</p>
                </div>
              </div>
            </div>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Link to="/contact" className="px-8 py-4 bg-gradient-to-r from-[#F37A1F] to-[#ff9f5a] text-white font-bold rounded-xl hover:shadow-xl hover:scale-105 transition-all text-center">
                Request Quote
              </Link>
              <Link to={`/product/${category}`} className="px-8 py-4 border-2 border-gray-300 text-gray-700 font-bold rounded-xl hover:border-[#F37A1F] hover:text-[#F37A1F] transition-all text-center">
                View All {activeCategory.category}
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // CATEGORY VIEW
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-orange-50/20 pt-16">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Link to="/product" className="hover:text-[#F37A1F] transition-colors">Products</Link>
            <span>/</span>
            <span className="text-gray-900 font-semibold">{activeCategory.category}</span>
          </div>
        </div>
      </div>

      {/* Hero */}
      <div className="bg-gradient-to-br from-gray-900 to-gray-800 text-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-start justify-between gap-8">
            <div className="flex-1">
              <div className="inline-block mb-4 px-4 py-2 rounded-full bg-[#F37A1F]/20 border border-[#F37A1F]/30">
                <span className="text-[#F37A1F] font-bold text-sm uppercase">Category</span>
              </div>
              <h1 className="text-4xl lg:text-5xl font-black mb-4">{activeCategory.category}</h1>
              <p className="text-lg text-gray-300 leading-relaxed max-w-2xl">{activeCategory.description}</p>
            </div>
            <button 
              onClick={() => navigate("/product")} 
              className="px-6 py-3 bg-white/10 backdrop-blur-sm border border-white/20 text-white font-semibold rounded-xl hover:bg-white/20 transition-all"
            >
              ← All Categories
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-lg sticky top-24 z-10">
              <h3 className="text-lg font-black text-gray-900 mb-4">Subcategories</h3>
              <div className="space-y-3">
                {activeCategory.sub.map((s) => (
                  <SubCategoryCard key={s.slug} catSlug={activeCategory.slug} sub={s} />
                ))}
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-black text-gray-900">Featured Products</h2>
              <span className="text-sm text-gray-500">{sampleProducts.length} models</span>
            </div>

            <div className="grid sm:grid-cols-2 gap-6 mb-10">
              {sampleProducts.map((p, i) => <ProductCard key={i} {...p} />)}
            </div>

            {/* CTA Box */}
            <div className="bg-gradient-to-br from-[#F37A1F] to-[#ff9f5a] rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-black mb-3">Need Expert Guidance?</h3>
              <p className="text-white/90 mb-6 leading-relaxed">
                Our technical team can help you choose the perfect equipment for your production line.
              </p>
              <Link to="/contact" className="inline-block px-8 py-4 bg-white text-[#F37A1F] font-bold rounded-xl hover:bg-gray-100 transition-all hover:scale-105 shadow-lg">
                Contact Sales Team
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}