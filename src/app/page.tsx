import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import SectionHeading from "@/components/SectionHeading";

import { profile } from "@/data/profile";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />

        <About />

        <section
          id="projects"
          className="container portfolio-section"
          aria-labelledby="project-heading"
        >
          <SectionHeading
            number="02"
            title="Selected Works."
            subtitle="A showcase of my projects and contributions."
            id="project-heading"
          />

          <div className="brutal-card">
            <h3>LinkPebble</h3>
            <p>Small links. Clear insights.</p>
          </div>
        </section>

        <section
          id="skills"
          className="container portfolio-section"
          aria-labelledby="skills-heading"
        >
          <SectionHeading
            number="03"
            title="Technical Skills"
            id="skills-heading"
          />
          <div className="brutal-card">
            <p>
              Backend Engineering · Full Stack · Cloud · AI
            </p>
          </div>
        </section>

        <section
          id="contact"
          className="container portfolio-section"
          aria-labelledby="contact-heading"
        >
          <SectionHeading
            number="04"
            title="Let&apos;s Connect"
            subtitle="Interested in collaborating or discussing software development opportunities?"
            id="contact-heading"
          />

          <div className="brutal-card">
            <div className="hero-actions">
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="brutal-button"
              >
                LinkedIn
              </a>

              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="brutal-button secondary"
              >
                GitHub
              </a>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}