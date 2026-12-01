import { goals } from "@/data/content";
import { SectionHeading } from "./SectionHeading";

export const GoalsSection = () => {
  return (
    <section id="goals" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-4xl">
        <SectionHeading className="mb-4">
          {goals.heading}
        </SectionHeading>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          {goals.intro}
        </p>

        <ol className="relative space-y-8 border-l-2 border-primary/40 ml-3 text-left">
          {goals.steps.map((s, i) => (
            <li key={i} className="pl-8 relative">
              <span
                aria-hidden="true"
                className="absolute -left-[9px] top-1.5 h-4 w-4 rounded-full bg-primary ring-4 ring-background"
              />
              <p className="text-sm font-medium text-primary">{s.label}</p>
              <h3 className="text-xl font-semibold mb-1">{s.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
