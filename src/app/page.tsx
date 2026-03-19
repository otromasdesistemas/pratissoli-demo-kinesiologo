import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Pain from "@/components/Pain";
import Specialties from "@/components/Specialties";
import Stats from "@/components/Stats";
import ForWhom from "@/components/ForWhom";
import Process from "@/components/Process";
import About from "@/components/About";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import Location from "@/components/Location";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Pain />
      <Specialties />
      <Stats />
      <ForWhom />
      <Process />
      <About />
      <Testimonials />
      <FAQ />
      <CTA />
      <Location />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
