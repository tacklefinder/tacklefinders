import Hero from "../components/Hero";
import EmailCapture from "../components/EmailCapture";
import DealPreview from "../components/DealPreview";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <main style={{ maxWidth: 980, margin: "0 auto", padding: "48px 20px" }}>
      <Hero />
      
      <section style={{ marginTop: 32 }}>
        <DealPreview />
      </section>

      <section style={{ marginTop: 32 }}>
        <EmailCapture />
      </section>

      <section style={{ marginTop: 48 }}>
        <h2 style={{ fontSize: 24, marginBottom: 12 }}>Why subscribe?</h2>
        <ul style={{ lineHeight: 1.8, paddingLeft: 18 }}>
          <li>Hand curated deals worth buying (no junk listings).</li>
          <li>Quick links + price context so you can decide fast.</li>
          <li>Be honest, you just like looking at tackle (we all do)</li>
        </ul>
      </section>

      <Footer />
    </main>
  );
}