import Image from "next/image";

import {
  GraduationCap,
  MapPin,
  Code2,
  Terminal,
  ArrowUpRight,
} from "lucide-react";

import SectionHeading from "@/components/SectionHeading";

import { profile } from "@/data/profile";

export default function About() {
  return (
    <section
      id="about"
      className="container portfolio-section"
      aria-labelledby="about-heading"
    >
      <SectionHeading
        number="01"
        title="About Me."
        subtitle="The person behind the code."
        id="about-heading"
      />

      <div className="about-grid">
        {/* Introduction */}

        <article className="brutal-card about-intro">
          <div className="card-label">
            <Terminal
              size={18}
              aria-hidden="true"
            />

            01 / INTRODUCTION
          </div>

          <h3>{profile.about.title}</h3>

          {profile.about.paragraphs.map((paragraph) => (
            <p key={paragraph}>
              {paragraph}
            </p>
          ))}

          <div className="about-motto">
            <ArrowUpRight
              size={18}
              aria-hidden="true"
            />

            {profile.about.motto}
          </div>
        </article>

        {/* Profile */}

        <article className="brutal-card about-photo">
          <div className="photo-frame">
            {profile.photo ? (
              <Image
                src={profile.photo}
                alt={`Portrait of ${profile.name}`}
                fill
                sizes="(max-width: 600px) 280px,
                       (max-width: 900px) 45vw,
                       360px"
                className="profile-image"
              />
            ) : (
              <div
                className="photo-placeholder"
                aria-hidden="true"
              >
                SM.
              </div>
            )}
          </div>

          <h3>{profile.name}</h3>

          <div className="photo-location">
            <MapPin
              size={16}
              aria-hidden="true"
            />

            {profile.location}
          </div>
        </article>

        {/* Education */}

        <article className="brutal-card about-education">
          <div className="card-label">
            <GraduationCap
              size={20}
              aria-hidden="true"
            />

            02 / EDUCATION
          </div>

          <h3>{profile.education.degree}</h3>

          <p className="university-name">
            {profile.education.university}
          </p>

          <div className="education-year">
            Expected graduation:{" "}
            {profile.education.graduation}
          </div>
        </article>

        {/* Engineering interests */}

        <article className="brutal-card about-interests">
          <div className="card-label">
            <Code2
              size={18}
              aria-hidden="true"
            />

            03 / ENGINEERING INTERESTS
          </div>

          <h3>What interests me.</h3>

          <ul className="interest-list">
            {profile.interests.map((interest) => (
              <li
                key={interest}
                className="interest-tag"
              >
                <span
                  className="interest-dot"
                  aria-hidden="true"
                />

                {interest}
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}