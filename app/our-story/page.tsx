import Header from "@/components/Header";
import Footer from "@/components/footer";

export default function OurStoryPage() {
  return (
    <>
      <Header />

      <main>
        <section>
          <h1>Our Story</h1>
          <p>Discover the journey behind Phoenix Coffee Company.</p>
        </section>

        <section>
          <h2>Our Beginning</h2>
          <p>Our passion for remarkable coffee inspires everything we do.</p>
        </section>

        <section>
          <h2>Our Philosophy</h2>
          <p>Quality, sustainability, and craftsmanship.</p>
        </section>
      </main>

      <Footer />
    </>
  );
}