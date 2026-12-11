import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Banner } from "@/components/sections/Banner";
import { ContactSection } from "@/components/sections/ContactSection";
import { Hero } from "@/components/sections/Hero";
import { Introduction } from "@/components/sections/Introduction";
import { OwnerSection } from "@/components/sections/OwnerSection";
import { Products } from "@/components/sections/Products";
import { SupplyJourney } from "@/components/sections/SupplyJourney";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";

// Re-render daily so the footer's copyright year stays current.
export const revalidate = 86400;

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <Introduction />
        <Products />
        <SupplyJourney />
        <WhyChooseUs />
        <Banner />
        <OwnerSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
