
import Header from "@/components/Header";
import Footer from "@/components/footer";
import CollectionHero from "@/components/collection/collection-hero";
import DarkRoast from "@/components/collection/dark-roast";
import SignatureBlend from "@/components/collection/signature-blend";
import SingleOrigin from "@/components/collection/single-origin";
import CoffeeCollectionShowcase from "@/components/collection/coffee-collection-showcase";

export default function CollectionPage() {
  return (
    <>
      <Header />

      <main>
        <CollectionHero />
        <DarkRoast />
        <SignatureBlend />
        <SingleOrigin />  
        <CoffeeCollectionShowcase />
      </main>

      <Footer />
    </>
  );
}
