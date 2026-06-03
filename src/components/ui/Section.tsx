import { cn } from "@/lib/cn";

interface SectionProps {
  className?: string;
  children: React.ReactNode;
  id?: string;
}

export function Section({ className, children, id }: SectionProps) {
  return (
    <section
      id={id}
      className={cn("py-[var(--spacing-section-mobile)] lg:py-[var(--spacing-section)]", className)}
    >
      {children}
    </section>
  );
}
