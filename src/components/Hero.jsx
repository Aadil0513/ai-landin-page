export default function Hero() {
  return (
    <section className="flex flex-col items-center justify-center text-center px-6 pt-32 pb-20">
      {/* Badge */}
      <div className="mb-8 flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-700 bg-gray-900/50 backdrop-blur-md">
        <span className="bg-neonTeal text-black text-xs font-bold px-2 py-0.5 rounded-full uppercase">
          AI & Software
        </span>
        <span className="text-sm text-gray-300">Solutions Built for the GCC →</span>
      </div>

      {/* Main Heading */}
      <h1 className="text-5xl md:text-7xl font-bold max-w-5xl leading-tight mb-8">
        Custom Software & AI Solutions <br /> 
        <span className="text-gray-400">for GCC Digital Era</span>
      </h1>

      {/* Description */}
      <p className="text-gray-400 max-w-2xl text-lg mb-10 leading-relaxed">
        We design future-ready platforms, <span className="text-white font-medium">AI-powered tools</span>, 
        and <span className="text-white font-medium">scalable backend systems</span> that help 
        enterprises, startups, and innovators across the GCC thrive in the digital era.
      </p>

      {/* Main CTA */}
      <button className="bg-neonTeal hover:bg-teal-400 text-black font-semibold px-8 py-4 rounded-full flex items-center gap-2 transition-all shadow-[0_0_20px_rgba(79,209,197,0.3)]">
        <span>✨</span> Get a Free Consultation
      </button>
    </section>
  );
}