import Hero from "@/components/Hero";

export default function Home() {
  return (
    <main>
      <Hero />

      <section
        id="projects"
        className="container"
        style={{ paddingBottom: "80px" }}
      >
        <h2>01 / Selected Works</h2>

        <p style={{ marginTop: "16px" }}>
          LinkPebble · ARGUS · LegalMind
        </p>
      </section>
    </main>
  );
}