import type { LucideIcon } from "lucide-react";
import { cn } from "cn";

interface EmptyStateProps {
  icon?: LucideIcon;
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-3 rounded-lg border border-border bg-surface px-6 py-10 text-center sm:px-8",
        className
      )}
    >
      {Icon && (
        <div className="flex size-10 items-center justify-center rounded-md border border-border bg-background text-primary">
          <Icon className="size-5" aria-hidden="true" />
        </div>
      )}
      <div className="flex max-w-md flex-col gap-1">
        <h3 className="font-heading text-base font-semibold text-foreground">
          {title}
        </h3>
        {description && (
          <p className="text-sm leading-relaxed text-muted-foreground">
            {description}
          </p>
        )}
      </div>
      {action && <div className="pt-1">{action}</div>}
    </div>
  );
}

