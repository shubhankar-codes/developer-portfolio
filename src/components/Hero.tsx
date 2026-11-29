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
    <section className="hero container" id="home">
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
      <div className="hero-title">
        <h1>
          {profile.name}
          <span>{profile.role}.</span>
        </h1>
      </div>

      <h2 className="hero-headline">
        {profile.headline}
      </h2>

      <p className="hero-description">
        {profile.description}
      </p>

      <div className="hero-actions">

        <a href="#projects" className="brutal-button">
          View My Work
          <ArrowUpRight size={20} />
        </a>

        <a
          href={profile.socials.resume}
          className="brutal-button secondary"
          download
        >
          Resume
          <FileDown size={20} />
        </a>

      </div>

      <div className="social-links">

        <a
          href={profile.socials.github}
          target="_blank"
          rel="noopener noreferrer"
        >
          <GitBranch size={20} />
          GitHub
        </a>

        <a
          href={profile.socials.linkedin}
          target="_blank"
          rel="noopener noreferrer"
        >
          <BriefcaseBusiness size={20} />
          LinkedIn
        </a>

        <a
          href={profile.socials.leetcode}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Code2 size={20} />
          LeetCode
        </a>

      </div>

    </section>
  );
}