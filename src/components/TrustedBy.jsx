export default function TrustedBy() {
  // Logos ka data (Aap inki jagah real SVG icons bhi laga sakte hain)
  const companies = [
    { name: "Boltshift", icon: "⚡" },
    { name: "Lightbox", icon: "📦" },
    { name: "FeatherDev", icon: "🪶" },
    { name: "GlobalBank", icon: "🌐" },
  ];

  return (
    <section className="w-full max-w-6xl mx-auto px-6 py-20 border-t border-white/5">
      <div className="flex flex-col items-center gap-12">
        {/* Subtitle */}
        <p className="text-[11px] uppercase tracking-[0.3em] text-gray-500 font-semibold">
          Trusted by 4,000+ companies
        </p>

        {/* Logos Grid */}
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20">
          {companies.map((company, index) => (
            <div 
              key={index} 
              className="flex items-center gap-3 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-500 cursor-pointer group"
            >
              {/* Mock Icon */}
              <span className="text-2xl group-hover:scale-110 transition-transform">
                {company.icon}
              </span>
              
              {/* Company Name */}
              <span className="text-xl md:text-2xl font-bold tracking-tighter text-white">
                {company.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}