import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustStrip from "@/components/TrustStrip";
import Features from "@/components/Features";
import Analytics from "@/components/Analytics";
import Security from "@/components/Security";
import Pricing from "@/components/Pricing";
import Testimonials from "@/components/Testimonials";
import About from "@/components/About";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-base-950">
      <Navbar />
      <Hero />
      <TrustStrip />
      <Features />
      <Analytics />
      <Security />
      <Pricing />
      <Testimonials />
      <About />
      <FinalCTA />
      <Footer />
    </main>
  );
}
