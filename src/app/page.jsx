import CaseStudySection from "@/components/Home/CaseStudySection";
import ContactSection from "@/components/Home/ContactSection";
import Footer from "@/components/Home/Footer";
import ForDeveloperSection from "@/components/Home/ForDeveloperSection";
// import Hero from "@/components/Home/Hero";
import HeroSection from "@/components/Home/HeroSection";
import Navbar from "@/components/Home/Navbar";
import Projects from "@/components/Home/Projects";
import ThoughtsSection from "@/components/Home/ThoughtsSection";
// import TtestimonialSection from "@/components/Home/TtestimonialSection";


export default function Home() {
  return (
    <div>
      {/* <Hero/> */}
      <Navbar/>
      <HeroSection/>
      <Projects/>
      <CaseStudySection/>
      {/* <ThoughtsSection/> */}
      {/* <ForDeveloperSection/> */}
      {/* <TtestimonialSection/> */}
      <ContactSection/>
      <Footer/>
    </div>
  );
}
