import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Programs from "../components/Programs";
import Pricing from "../components/Pricing";
import ServiceArea from "../components/ServiceArea";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About/>
        <Programs/>
        <Pricing/>
        <ServiceArea/>
        <Contact/>
        <Footer/>
      </main>
    </>
  );
}
