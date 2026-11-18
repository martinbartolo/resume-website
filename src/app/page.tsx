import { ArrowRight, ExternalLink } from "lucide-react";
import Link from "next/link";

import { homeTagline, projectsTabId } from "~/content/site";

import SocialIcons from "../components/social-icons";
import Tabs from "../components/tabs";
import { ThemeToggle } from "../components/theme-toggle";
import links from "../content/links.json";
import sideProjects from "../content/side-projects.json";
import workExperience from "../content/work-experience.json";

function ExperienceSection() {
  return (
    <div className="space-y-10">
      {workExperience.map((item, index) => (
        <article key={index} className="space-y-2">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <h2 className="text-foreground text-lg font-medium">
              {item.position} at{" "}
              {item.link ? (
                <Link
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="decoration-muted-foreground/50 hover:decoration-foreground underline decoration-1 underline-offset-4 transition-colors"
                >
                  {item.company}
                </Link>
              ) : (
                item.company
              )}
            </h2>
            <p className="text-muted-foreground text-xs whitespace-nowrap">
              {item.date}
            </p>
          </div>
          <div className="text-muted-foreground space-y-2 text-sm leading-relaxed">
            {item.description.map((desc, i) => (
              <p key={i}>{desc}</p>
            ))}
          </div>
        </article>
      ))}
    </div>
  );
}

function ProjectLink({ href }: { href: string }) {
  const internal = href.startsWith("/");
  const Icon = internal ? ArrowRight : ExternalLink;
  return (
    <Link
      href={href}
      target={internal ? undefined : "_blank"}
      rel={internal ? undefined : "noopener noreferrer"}
      className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1 text-xs font-medium transition-colors"
    >
      {internal ? "Read case study" : "Visit"}
      <Icon className="size-3" />
    </Link>
  );
}

function ProjectsSection() {
  return (
    <div className="space-y-10">
      {sideProjects.map((item, index) => (
        <article key={index} className="space-y-2">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h2 className="text-foreground text-lg font-medium">
              {item.title}
            </h2>
            {item.link && <ProjectLink href={item.link} />}
          </div>
          <p className="text-muted-foreground text-sm leading-relaxed">
            {item.description}
          </p>
        </article>
      ))}
    </div>
  );
}

export default function Home() {
  const tabs = [
    { id: "experience", label: "Experience", content: <ExperienceSection /> },
    { id: projectsTabId, label: "Projects", content: <ProjectsSection /> },
  ];

  return (
    <article className="w-full space-y-8">
      <header className="space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-foreground text-3xl font-semibold tracking-tight">
            Hey, I&apos;m Martin
          </h1>
          <ThemeToggle />
        </div>
        <p className="text-muted-foreground text-base leading-relaxed">
          {homeTagline}
        </p>
      </header>

      <SocialIcons links={links} />

      <Tabs tabs={tabs} />

      <footer className="text-muted-foreground pt-8 text-xs">
        Made by Martin Bartolo
      </footer>
    </article>
  );
}
