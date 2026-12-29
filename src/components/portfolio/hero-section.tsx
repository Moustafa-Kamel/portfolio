import { ArrowDown, Download, Mail, MapPin } from "lucide-react";
import { contact, profile } from "@/data/portfolio";
import { RollText } from "./roll-text";
import { GitHubIcon, LinkedInIcon } from "./icons";
import { InteractivePortrait } from "./interactive-portrait";
import { LetterText } from "./letter-heading";

export function HeroSection() {
  return (
    <section id="home" className="pf-hero" aria-label="Introduction">
      <div className="pf-intro">
        <div className="pf-place">
          <MapPin className="pf-icon" strokeWidth={1.8} aria-hidden="true" />
          <span>{profile.location}</span>
        </div>

        <h1>
          <LetterText text={profile.greeting} isLarge />
          <br />
          <span>
            <LetterText text={`${profile.roleTitle}.`} isLarge />
          </span>
        </h1>

        <p className="pf-hero-lead">{profile.heroHeadline}</p>
        <p className="pf-hero-desc">{profile.supportingDescription}</p>

        <div className="pf-controls">
          <div className="pf-ctas">
            <a className="pf-solid pf-focus" href="#projects">
              <RollText text={profile.primaryCta} />
              <ArrowDown className="pf-icon" strokeWidth={1.8} aria-hidden="true" />
            </a>
            {profile.resumeUrl ? (
              <a
                className="pf-outline pf-focus"
                href={profile.resumeUrl}
                download
                data-cursor-tip="Download"
              >
                <RollText text="Download CV" />
                <Download className="pf-icon" strokeWidth={1.8} aria-hidden="true" />
              </a>
            ) : (
              <a className="pf-outline pf-focus" href="#contact">
                <RollText text={profile.secondaryCta} />
                <Mail className="pf-icon" strokeWidth={1.8} aria-hidden="true" />
              </a>
            )}
          </div>

          <div className="pf-networks">
            <a
              className="pf-social pf-focus"
              href={contact.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <GitHubIcon className="pf-icon" />
              <span className="pf-social-label">GitHub</span>
            </a>
            <a
              className="pf-social pf-focus"
              href={contact.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <LinkedInIcon className="pf-icon" />
              <span className="pf-social-label">LinkedIn</span>
            </a>
          </div>
        </div>
      </div>

      <InteractivePortrait
        src={profile.portrait.src}
        alt={profile.portrait.alt}
        width={profile.portrait.width}
        height={profile.portrait.height}
      />
    </section>
  );
}
