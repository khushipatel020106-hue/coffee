import Header from "@/components/Header";
import Footer from "@/components/footer";

export default function ContactPage() {
  return (
    <>
      <Header />

      <main>
        <section>
          <h1>Get In Touch</h1>
          <p>We would love to hear from you.</p>
        </section>

        <section>
          <h2>Contact Information</h2>
          <p>Email: hello@phoenixcoffee.com</p>
        </section>

        <section>
          <h2>Send Us a Message</h2>

          {/* Contact form will go here */}
        </section>
      </main>

      <Footer />
    </>
  );
}