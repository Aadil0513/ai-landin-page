import Navbar from '../src/components/Navbar';
// import Hero from './components/Hero';
import Hero from "../src/components/Hero"
import GridBackground from "../src/components/GridBackground"

import TrustedBy from '../src/components/TrustedBy';

export default function Home() {
  return (
    <main className="min-h-screen bg-darkBg text-white overflow-hidden relative">
      {/* Background Gradient Effect */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-40">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-neonTeal rounded-full blur-[120px]" />
      </div>
      
      <GridBackground />
      <Navbar />
      <Hero />
      <TrustedBy />
    </main>
  );
}