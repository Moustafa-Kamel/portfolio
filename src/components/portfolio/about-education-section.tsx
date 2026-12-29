import { GraduationCap, Landmark } from "lucide-react";
import type { EducationItem } from "@/types/portfolio";
import { LetterText } from "./letter-heading";

interface AboutEducationSectionProps {
  heading: string;
  paragraphs: readonly string[];
  education: readonly EducationItem[];
}

export function AboutEducationSection({
  heading,
  paragraphs,
  education,
}: AboutEducationSectionProps) {
  return (
    <section id="about" className="pf-section pf-about">
      <div>
        <h2>
          <LetterText text={heading} />
          <span aria-hidden="true">.</span>
        </h2>
        {paragraphs.map((text) => (
          <p key={text.slice(0, 24)}>{text}</p>
        ))}
      </div>

      <div>
        <h2>
          <LetterText text="Education" />
          <span aria-hidden="true">.</span>
        </h2>
        {education.map((entry) => (
          <div key={entry.institution} className="pf-degree">
            {entry.icon === "study" ? (
              <GraduationCap
                className="pf-degree-icon"
                strokeWidth={1.8}
                aria-hidden="true"
              />
            ) : (
              <Landmark
                className="pf-degree-icon"
                strokeWidth={1.8}
                aria-hidden="true"
              />
            )}
            <div>
              <h3>{entry.institution}</h3>
              <p>{entry.program}</p>
              <small>
                {entry.status} · {entry.completionDate}
              </small>
              {entry.verificationUrl && (
                <a className="pf-certificate pf-focus" href={entry.verificationUrl} target="_blank" rel="noopener noreferrer">
                  Verify Certificate
                </a>
              )}
            </div>
          </div>
        ))}
        <h3 className="pf-languages-heading">Languages</h3>
        <dl className="pf-languages">
          <div><dt>Arabic</dt><dd>Native</dd></div>
          <div><dt>English</dt><dd>Conversational</dd></div>
        </dl>
      </div>
    </section>
  );
}
