import Hero from "../components/sections/Hero";
import Services from "../components/sections/Services";
import Founder from "../components/sections/Founder";
import TaxCalendar from "../components/sections/TaxCalendar";
import CTABanner from "../components/sections/CTABanner";
import ContactForm from "../components/sections/ContactForm";

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Founder />
      <TaxCalendar />
      <CTABanner />
      <ContactForm />
    </>
  );
}
