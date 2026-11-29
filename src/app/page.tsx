import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";

import { profile } from "@/data/profile";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />

        <section
          id="about"
          className="container portfolio-section"
        >
          <h2>01 / About Me</h2>

          <div className="brutal-card">
            <p>{profile.description}</p>

            <p style={{ marginTop: "12px" }}>
              {profile.education.degree}
            </p>
          </div>
        </section>

        <section
          id="projects"
          className="container portfolio-section"
        >
          <h2>02 / Selected Works</h2>

          <div className="brutal-card">
            <h3>LinkPebble</h3>
            <p>Small links. Clear insights.</p>
          </div>
        </section>

        <section
          id="skills"
          className="container portfolio-section"
        >
          <h2>03 / Technical Skills</h2>

          <div className="brutal-card">
            <p>
              Backend Engineering · Full Stack · Cloud · AI
            </p>
          </div>
        </section>

        <section
          id="contact"
          className="container portfolio-section"
        >
          <h2>04 / Let&apos;s Connect</h2>

          <div className="brutal-card">
            <p>
              Interested in collaborating or discussing
              software development opportunities?
            </p>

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