import {
  about,
  contact,
  education,
  featuredProject,
  navigation,
  profile,
  selectedProjects,
  techStack,
} from "@/data/portfolio";
import { AboutEducationSection } from "@/components/portfolio/about-education-section";
import { ContactSection } from "@/components/portfolio/contact-section";
import { CustomCursor } from "@/components/portfolio/custom-cursor";
import { FeaturedProject } from "@/components/portfolio/featured-project";
import { HeroSection } from "@/components/portfolio/hero-section";
import { SectionReveal } from "@/components/portfolio/section-reveal";
import { SelectedProjects } from "@/components/portfolio/selected-projects";
import { SiteFooter } from "@/components/portfolio/site-footer";
import { SiteHeader } from "@/components/portfolio/site-header";
import { TechStackSection } from "@/components/portfolio/tech-stack-section";

export default function HomePage() {
  return (
    <>
      <CustomCursor />
      <SectionReveal />
      <a href="#main" className="pf-skip">
        Skip to content
      </a>

      <SiteHeader
        brandName={profile.shortName}
        items={navigation}
        resumeUrl={profile.resumeUrl}
        githubUrl={contact.links.github}
      />

      <main id="main" className="pf-wrap">
        <HeroSection />
        <FeaturedProject project={featuredProject} />
        <SelectedProjects projects={selectedProjects} />
        <TechStackSection skills={techStack} />
        <AboutEducationSection
          heading={about.heading}
          paragraphs={about.paragraphs}
          education={education}
        />
        <ContactSection
          heading={contact.heading}
          description={contact.description}
          email={contact.email}
          githubUrl={contact.links.github}
          linkedinUrl={contact.links.linkedin}
        />
      </main>

      <SiteFooter name={profile.shortName} />
    </>
  );
}
