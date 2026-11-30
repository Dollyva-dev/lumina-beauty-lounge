import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import BrandStandards from "@/components/sections/BrandStandards";
import ServiceMenu from "@/components/sections/ServiceMenu";
import BridalPackages from "@/components/sections/BridalPackages";
import LookbookGallery from "@/components/sections/LookbookGallery";
import Testimonials from "@/components/sections/Testimonials";
import LocationContact from "@/components/sections/LocationContact";
import Footer from "@/components/layout/Footer";
import BookingDrawer from "@/components/booking/BookingDrawer";
import MobileActionBar from "@/components/layout/MobileActionBar";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <BrandStandards />
        <ServiceMenu />
        <BridalPackages />
        <LookbookGallery />
        <Testimonials />
        <LocationContact />
      </main>
      <Footer />
      <BookingDrawer />
      <MobileActionBar />
    </>
  );
}
