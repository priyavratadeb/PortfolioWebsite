import {
  ExternalLink,
  GitBranch,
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

        {/* ---------- More projects (scalable grid) ---------- */}
        {projects.length > 0 && (
          <>
            <h3 className="text-2xl font-semibold mt-16 mb-8 text-center">
              More Projects
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
              {projects.map((project) => (
                <div
                  key={project.id}
                  className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover"
                >
                  <div className="h-48 overflow-hidden">
                    <SmartImage
                      src={project.image}
                      alt={project.imageAlt}
                      imgClassName="transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>

                  <div className="p-6">
                    <ul className="flex flex-wrap gap-2 mb-4">
                      {project.tags.map((tag) => (
                        <li
                          key={tag}
                          className="px-2 py-1 text-xs font-medium border rounded-full bg-secondary text-secondary-foreground"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>

                    <h4 className="text-xl font-semibold mb-1">{project.title}</h4>
                    <p className="text-muted-foreground text-sm mb-4">
                      {project.description}
                    </p>
                    <div className="flex space-x-3">
                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.title} demo`}
                          className="text-foreground/80 hover:text-primary transition-colors duration-300"
                        >
                          <ExternalLink size={20} />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.title} source code`}
                          className="text-foreground/80 hover:text-primary transition-colors duration-300"
                        >
                          <GitBranch size={20} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
};
