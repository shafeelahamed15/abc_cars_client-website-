import Header from "@/components/site/Header";
import Hero from "@/components/site/Hero";
import LogoStrip from "@/components/site/LogoStrip";
import Services from "@/components/site/Services";
import Fleet from "@/components/site/Fleet";
import AddOns from "@/components/site/AddOns";
import Features from "@/components/site/Features";
import Testimonials from "@/components/site/Testimonials";
import Contact from "@/components/site/Contact";
import Footer from "@/components/site/Footer";
import WhatsAppFab from "@/components/site/WhatsAppFab";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <LogoStrip />
        <Services />
        <Fleet />
        <AddOns />
        <Features />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
