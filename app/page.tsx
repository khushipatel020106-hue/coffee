
import Footer from "@/components/footer";
import Header from "@/components/Header";
import CoffeeExperience from "@/components/home/coffee-experience";
import Hero from "@/components/home/Hero";
import Newsletter from "@/components/home/newsletter";
import OurPhilosophy from "@/components/home/our-philosophy";
import OurStory from "@/components/home/our-story";
import SignatureCollection from "@/components/home/signature-collection";


export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <OurStory />
      <SignatureCollection /> 
      <CoffeeExperience />
      <OurPhilosophy /> 
      <Newsletter />
      <Footer />
      
    </main>
  );
}
