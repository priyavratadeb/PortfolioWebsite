export const SectionHeading = ({ children, className = "mb-12" }) => (
  <div className={`text-center ${className}`}>
    <h2 className="text-3xl font-bold md:text-4xl">{children}</h2>
    <div
      aria-hidden="true"
      className="mx-auto mt-4 h-px w-12 bg-gradient-to-r from-transparent via-primary to-transparent"
    />
  </div>
);
