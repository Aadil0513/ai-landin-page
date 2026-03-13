export default function Navbar() {
  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-5xl">
      <div className="bg-black/60 backdrop-blur-xl border border-gray-800 rounded-full px-8 py-3 flex items-center justify-between">
        <div className="text-2xl font-bold flex items-center gap-2">
          <div className="w-8 h-8 bg-gray-200 rounded-sm skew-x-12" /> {/* Mock Logo */}
          Duremere.<span className="text-neonTeal" >Ai</span>
        </div>
        
        <div className="hidden md:flex gap-8 text-sm text-gray-300">
          <a href="#" className="hover:text-white">What We Do</a>
          <a href="#" className="hover:text-white">Why Us?</a>
          <a href="#" className="hover:text-white">Case Studies</a>
        </div>

        {/* <button className="hidden md:block bg-neonTeal/10 border border-neonTeal/30 text-neonTeal text-xs font-semibold px-5 py-2 rounded-full hover:bg-neonTeal hover:text-black transition-all">
          Get a Free Consultation
        </button> */}

        <button className="hidden md:block bg-[#288389]/10 border border-[#288389]/30 text-[#288389] text-xs font-semibold px-5 py-2 rounded-full hover:bg-[#288389] hover:text-white transition-all shadow-[0_0_15px_rgba(40,131,137,0.2)]">
  Get a Free Consultation
</button>
      </div>
    </nav>
  );
}