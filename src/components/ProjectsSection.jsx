import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  GitBranch,
  Pause,
  Play,
} from "lucide-react";
import { discovery, projects } from "@/data/content";
import { SmartImage } from "./SmartImage";
import { SectionHeading } from "./SectionHeading";


const Paragraphs = ({ items, compact = false }) =>
  items.map((p, i) => (
    <p
      key={i}
      className={`text-muted-foreground leading-7 ${
        compact ? "mb-3 last:mb-0" : "mb-4 last:mb-0"
      }`}
    >
      {p}
    </p>
  ));

export const ProjectsSection = () => {
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotionPreference = () => setPrefersReducedMotion(motionPreference.matches);

    updateMotionPreference();
    motionPreference.addEventListener("change", updateMotionPreference);
    return () => motionPreference.removeEventListener("change", updateMotionPreference);
  }, []);

  useEffect(() => {
    if (
      projects.length < 2 ||
      isPaused ||
      isHovered ||
      isFocused ||
      prefersReducedMotion
    ) {
      return undefined;
    }

    const rotationTimer = window.setInterval(() => {
      setActiveProjectIndex((index) => (index + 1) % projects.length);
    }, 6000);

    return () => window.clearInterval(rotationTimer);
  }, [isPaused, isHovered, isFocused, prefersReducedMotion]);

  const showProject = (index) => {
    setActiveProjectIndex((index + projects.length) % projects.length);
  };
  const activeProject = projects[activeProjectIndex];

  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <SectionHeading>Projects</SectionHeading>

        {/* ---------- Discovery Project Feature ---------- */}
        <article
          aria-labelledby="discovery-title"
          className="overflow-hidden rounded-2xl border border-border/80 bg-card shadow-xs text-left"
        >
          <header className="px-6 py-8 md:px-10 md:py-10">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="max-w-2xl">
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                  Featured project
                </p>
                <h3 id="discovery-title" className="text-3xl md:text-4xl font-semibold">
                  {discovery.title}
                </h3>
              </div>
              {discovery.inProgress && (
                <span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                  In progress
                </span>
              )}
            </div>
            <p className="mt-4 max-w-3xl text-base leading-7 text-muted-foreground md:text-lg">
              {discovery.subtitle}
            </p>
            <div className="mt-6 flex flex-wrap gap-2" aria-label="Project technologies">
              {["ESP32", "C++", "Arduino IDE", "Sensors"].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-border bg-secondary/70 px-3 py-1 text-xs font-medium text-secondary-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>
          </header>

          <div className="flex flex-col gap-10 px-6 pb-8 md:px-10 md:pb-10">
            <section>
              <h4 className="text-xl md:text-2xl font-semibold">The Problem</h4>
              <div className="mt-4">
                <Paragraphs items={discovery.problem} compact />
              </div>
            </section>

            <section>
              <h4 className="text-xl md:text-2xl font-semibold">The Process</h4>
              <div className="mt-4">
                <Paragraphs items={discovery.process} compact />
              </div>
            </section>
          </div>

          {discovery.images.length > 0 && (
            <section className="px-6 pb-8 md:px-10 md:pb-10">
              <h4 className="mb-5 text-xl md:text-2xl font-semibold">Build Gallery</h4>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                {discovery.images.map((img) => (
                  <figure key={img.src} className="group">
                    <div className="aspect-4/3 overflow-hidden rounded-xl border border-border/80 bg-secondary">
                      <SmartImage
                        src={img.src}
                        alt={img.alt}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        imgClassName="h-full w-full object-cover"
                      />
                    </div>
                    <figcaption className="mt-3 text-sm font-medium text-muted-foreground">
                      {img.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>
          )}

          <section className="px-6 pb-8 md:px-10 md:pb-10">
            <h4 className="text-xl md:text-2xl font-semibold">The Outcome</h4>
            <div className="mt-4 max-w-4xl">
              <Paragraphs items={discovery.outcome} compact />
            </div>
          </section>

          {discovery.video && (
            <div className="mt-10 aspect-video overflow-hidden rounded-md">
              <iframe
                src={discovery.video}
                title={`${discovery.title} video`}
                className="h-full w-full"
                loading="lazy"
                allowFullScreen
              />
            </div>
          )}

          {discovery.links.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-4">
              {discovery.links.map((l) => (
                <a
                  key={l.url}
                  href={l.url}
                  target="_blank"
                  rel="noreferrer"
                  className="outline-button flex items-center gap-2"
                >
                  <ExternalLink size={16} aria-hidden="true" /> {l.label}
                </a>
              ))}
            </div>
          )}
        </article>

        {/* ---------- Additional projects carousel ---------- */}
        {projects.length > 0 && (
          <section
            aria-label="Additional projects"
            className="mt-16"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onFocusCapture={() => setIsFocused(true)}
            onBlurCapture={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) {
                setIsFocused(false);
              }
            }}
          >
            <h3 className="text-2xl font-semibold mb-8 text-center">
              Additional Projects
            </h3>

            <article
              aria-label={`${activeProject.title}, project ${activeProjectIndex + 1} of ${projects.length}`}
              aria-roledescription="slide"
              className="grid overflow-hidden rounded-2xl border border-border/80 bg-card shadow-xs md:grid-cols-2"
            >
              <div className="min-h-64 overflow-hidden bg-secondary md:min-h-full">
                <SmartImage
                  src={activeProject.image}
                  alt={activeProject.imageAlt}
                  className="h-full w-full"
                  imgClassName="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-col p-6 md:p-8">
                <ul className="mb-5 flex flex-wrap gap-2" aria-label="Project technologies">
                  {activeProject.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-border bg-secondary/70 px-3 py-1 text-xs font-medium text-secondary-foreground"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>

                <h4 className="text-2xl font-semibold md:text-3xl">{activeProject.title}</h4>
                <p className="mt-4 leading-7 text-muted-foreground">
                  {activeProject.description}
                </p>

                {activeProject.details?.length > 0 && (
                  <dl className="mt-6 space-y-4 border-t border-border pt-5">
                    {activeProject.details.map((detail) => (
                      <div key={detail.label}>
                        <dt className="font-semibold">{detail.label}</dt>
                        <dd className="mt-1 text-sm leading-6 text-muted-foreground">
                          {detail.text}
                        </dd>
                      </div>
                    ))}
                  </dl>
                )}

                <div className="mt-6 flex flex-wrap gap-3">
                  {activeProject.demoUrl && (
                    <a
                      href={activeProject.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="outline-button flex items-center gap-2"
                    >
                      <ExternalLink size={16} aria-hidden="true" />
                      Live demo
                    </a>
                  )}
                  {activeProject.githubUrl && (
                    <a
                      href={activeProject.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="outline-button flex items-center gap-2"
                    >
                      <GitBranch size={16} aria-hidden="true" />
                      Source code
                    </a>
                  )}
                </div>
              </div>
            </article>

            <div className="mt-6 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => showProject(activeProjectIndex - 1)}
                aria-label="Show previous project"
                className="rounded-full border border-border p-2 text-foreground transition-colors hover:bg-secondary"
              >
                <ArrowLeft size={18} aria-hidden="true" />
              </button>

              {projects.map((project, index) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => showProject(index)}
                  aria-label={`Show ${project.title}`}
                  aria-current={index === activeProjectIndex ? "true" : undefined}
                  className={`h-2.5 rounded-full transition-all ${
                    index === activeProjectIndex
                      ? "w-7 bg-primary"
                      : "w-2.5 bg-muted-foreground/40 hover:bg-muted-foreground"
                  }`}
                />
              ))}

              <button
                type="button"
                onClick={() => showProject(activeProjectIndex + 1)}
                aria-label="Show next project"
                className="rounded-full border border-border p-2 text-foreground transition-colors hover:bg-secondary"
              >
                <ArrowRight size={18} aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => setIsPaused((paused) => !paused)}
                aria-label={isPaused ? "Resume automatic rotation" : "Pause automatic rotation"}
                className="rounded-full border border-border p-2 text-foreground transition-colors hover:bg-secondary"
              >
                {isPaused ? (
                  <Play size={18} aria-hidden="true" />
                ) : (
                  <Pause size={18} aria-hidden="true" />
                )}
              </button>
            </div>

            <p className="sr-only" aria-live="polite">
              Showing {activeProject.title}, project {activeProjectIndex + 1} of {projects.length}.
            </p>
          </section>
        )}
      </div>
    </section>
  );
};
