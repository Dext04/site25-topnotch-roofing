import Header from "@/components/Header";
import Hero from "@/components/Hero";
import TrustStrip from "@/components/TrustStrip";
import Services from "@/components/Services";
import WhyChooseUs from "@/components/WhyChooseUs";
import About from "@/components/About";
import Process from "@/components/Process";
import Reviews from "@/components/Reviews";
import Gallery from "@/components/Gallery";
import Areas from "@/components/Areas";
import EmergencyCTA from "@/components/EmergencyCTA";
import FAQ from "@/components/FAQ";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import FloatingCallButton from "@/components/FloatingCallButton";

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <TrustStrip />
      <Services />
      <WhyChooseUs />
      <About />
      <Process />
      <Reviews />
      <Gallery />
      <Areas />
      <EmergencyCTA />
      <FAQ />
      <ContactForm />
      <Footer />
      <FloatingCallButton />
    </>
  );
}
