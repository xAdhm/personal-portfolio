import About from "@/components/About";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Nav from "@/components/Nav";
import Tools from "@/components/Tools";
import Work from "@/components/Work";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="top">
        <Hero />
        <Tools />
        <About />
        <Work />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
