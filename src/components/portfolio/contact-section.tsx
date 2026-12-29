import { profile } from "@/data/portfolio";
import { Download, Mail } from "lucide-react";
import { CopyEmailButton } from "./copy-email-button";
import { GitHubIcon, LinkedInIcon } from "./icons";
import { LetterText } from "./letter-heading";

interface ContactSectionProps {
  heading: string;
  description: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
}

export function ContactSection({
  heading,
  description,
  email,
  githubUrl,
  linkedinUrl,
}: ContactSectionProps) {
  return (
    <section id="contact" className="pf-section pf-contact">
      <div className="pf-pitch">
        <h2>
          <LetterText text={heading} />
          <span aria-hidden="true">.</span>
        </h2>
        <p>{description}</p>
        <div className="pf-networks">
          <a
            className="pf-social pf-focus"
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <GitHubIcon className="pf-icon" />
            GitHub
          </a>
          <a
            className="pf-social pf-focus"
            href={linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <LinkedInIcon className="pf-icon" />
            LinkedIn
          </a>
          {profile.resumeUrl && (
            <a className="pf-social pf-focus" href={profile.resumeUrl} download>
              Resume
              <Download className="pf-icon" strokeWidth={1.8} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>

      <div className="pf-reach">
        <div className="pf-address">
          <a className="pf-focus" href={`mailto:${email}`}>
            <Mail className="pf-mail-icon" strokeWidth={1.8} aria-hidden="true" />
            <span id="portfolio-email-text">{email}</span>
          </a>
          <CopyEmailButton email={email} />
        </div>
      </div>
    </section>
  );
}
