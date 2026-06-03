import { cn } from "@/lib/cn";

interface ContainerProps {
  className?: string;
  children: React.ReactNode;
}

export function Container({ className, children }: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-[1280px] px-4 md:px-10",
        className
      )}
    >
      {children}
    </div>
  );
}
