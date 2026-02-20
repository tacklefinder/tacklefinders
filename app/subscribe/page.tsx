import EmailCapture from "../../components/EmailCapture";
import Footer from "../../components/Footer";

export default function Home() {
  return (
    <main style={{ maxWidth: 980, margin: "0 auto", padding: "48px 20px" }}>

      <section>
        <EmailCapture />
      </section>

      <section>
        <Footer />
      </section>
    </main>
  );
}