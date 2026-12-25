import { cn } from "cn";

interface PageContainerProps extends React.ComponentProps<"div"> {
  size?: "narrow" | "default" | "wide";
}

const widthClasses = {
  narrow: "max-w-3xl",
  default: "max-w-6xl",
  wide: "max-w-7xl",
} as const;

export function PageContainer({
  size = "default",
  className,
  ...props
}: PageContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-4 sm:px-6 lg:px-8",
        widthClasses[size],
        className
      )}
      {...props}
    />
  );
}

interface PageSectionProps extends React.ComponentProps<"section"> {
  tone?: "default" | "surface";
}

export function PageSection({
  tone = "default",
  className,
  ...props
}: PageSectionProps) {
  return (
    <section
      className={cn(
        "py-12 sm:py-16 lg:py-20",
        tone === "surface" && "border-y border-border bg-surface",
        className
      )}
      {...props}
    />
  );
}
