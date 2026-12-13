import Header from "@/components/Header";
import Footer from "@/components/footer";

export default function BrewingPage() {
  return (
    <>
      <Header />

      <main>
        <section>
          <h1>The Art of Brewing</h1>
          <p>Discover the perfect way to brew your coffee.</p>
        </section>

        <section>
          <h2>French Press</h2>
        </section>

        <section>
          <h2>Pour Over</h2>
        </section>

        <section>
          <h2>Espresso</h2>
        </section>

        <section>
          <h2>Cold Brew</h2>
        </section>
      </main>

      <Footer />
    </>
  );
}