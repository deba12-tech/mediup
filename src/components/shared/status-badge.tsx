import { cn } from "cn";
import { Badge } from "@/components/ui/badge";

export type StatusTone = "primary" | "neutral" | "success" | "warning" | "danger";

const toneToVariant: Record<
  StatusTone,
  "default" | "secondary" | "success" | "warning" | "danger"
> = {
  primary: "default",
  neutral: "secondary",
  success: "success",
  warning: "warning",
  danger: "danger",
};

const dotClasses: Record<StatusTone, string> = {
  primary: "bg-primary",
  neutral: "bg-text-secondary",
  success: "bg-success",
  warning: "bg-warning",
  danger: "bg-danger",
};

interface StatusBadgeProps {
  tone?: StatusTone;
  children: React.ReactNode;
  dot?: boolean;
  className?: string;
}

export function StatusBadge({
  tone = "neutral",
  children,
  dot = false,
  className,
}: StatusBadgeProps) {
  return (
    <Badge
      variant={toneToVariant[tone]}
      className={cn("font-medium", className)}
    >
      {dot && (
        <span
          aria-hidden="true"
          className={cn("size-1.5 shrink-0 rounded-full", dotClasses[tone])}
        />
      )}
      {children}
    </Badge>
  );
}

