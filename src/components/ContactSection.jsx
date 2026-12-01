import { ExternalLink, Mail, MapPin } from "lucide-react";
import { contact, profile } from "@/data/content";
import { SectionHeading } from "./SectionHeading";

export const ContactSection = () => {
  return (
    <section id="contact" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-3xl">
        <SectionHeading className="mb-4">
          {contact.heading}
        </SectionHeading>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          {contact.text}
        </p>

        <div className="bg-card p-8 rounded-lg shadow-xs space-y-6 text-left">
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-full bg-primary/10">
              <Mail className="h-6 w-6 text-primary" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-medium">Email</h3>
              <a
                href={`mailto:${profile.email}`}
                className="text-muted-foreground hover:text-primary transition-colors break-all"
              >
                {profile.email}
              </a>
            </div>
          </div>

          {profile.location && (
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-full bg-primary/10">
                <MapPin className="h-6 w-6 text-primary" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-medium">Location</h3>
                <p className="text-muted-foreground">{profile.location}</p>
              </div>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <a
              href={`mailto:${profile.email}`}
              className="cosmic-button text-center"
            >
              Send me an email
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="outline-button flex items-center justify-center gap-2"
            >
              LinkedIn <ExternalLink size={16} aria-hidden="true" />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="outline-button flex items-center justify-center gap-2"
            >
              GitHub <ExternalLink size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
