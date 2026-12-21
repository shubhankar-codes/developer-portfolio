import {
  ArrowUpRight,
  GitBranch,
  BriefcaseBusiness,
  Code2,
  FileDown,
} from "lucide-react";

import { profile } from "@/data/profile";

export default function Hero() {
  return (
    <section
      className="hero container"
      id="home"
      aria-labelledby="hero-heading"
    >
      {/* Introduction and availability */}

      <div className="hero-top">
        <div className="intro-label">
          HELLO, WORLD!
        </div>

        {profile.availableForWork && (
          <div className="availability">
            <span
              className="status-dot"
              aria-hidden="true"
            />

            {profile.availabilityText}
          </div>
        )}
      </div>

      {/* Main title */}

      <div className="hero-title">
        <h1 id="hero-heading">
          <span className="hero-name">{profile.name}</span>
          <span className="hero-role">{profile.role}.</span>
        </h1>
      </div>

      {/* Professional introduction */}

      <h2 className="hero-headline">
        {profile.headline}
      </h2>

      <p className="hero-description">
        {profile.description}
      </p>

      {/* Primary actions */}

      <div className="hero-actions">
        <a
          href="#projects"
          className="brutal-button"
        >
          View My Work

          <ArrowUpRight
            size={20}
            aria-hidden="true"
          />
        </a>

        <a
          href={profile.socials.resume}
          className="brutal-button secondary"
          download="Shubhankar-Mishra-Resume.pdf"
        >
          Resume

          <FileDown
            size={20}
            aria-hidden="true"
          />
        </a>
      </div>

      {/* Social profiles */}

      <div className="social-links">
        <a
          href={profile.socials.github}
          target="_blank"
          rel="noopener noreferrer"
        >
          <GitBranch
            size={20}
            aria-hidden="true"
          />

          GitHub
        </a>

        <a
          href={profile.socials.linkedin}
          target="_blank"
          rel="noopener noreferrer"
        >
          <BriefcaseBusiness
            size={20}
            aria-hidden="true"
          />

          LinkedIn
        </a>

        <a
          href={profile.socials.leetcode}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Code2
            size={20}
            aria-hidden="true"
          />

          LeetCode
        </a>
      </div>
    </section>
  );
}