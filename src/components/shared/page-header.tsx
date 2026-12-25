import { cn } from "cn";

interface PageHeaderProps {
  title: string;
  description?: string;
  eyebrow?: string;
  actions?: React.ReactNode;
  className?: string;
}

export function PageHeader({
  title,
  description,
  eyebrow,
  actions,
  className,
}: PageHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between",
        className
      )}
    >
      <div className="flex min-w-0 flex-col gap-1">
        {eyebrow && (
          <p className="text-xs font-bold tracking-[.14em] text-cobalt uppercase">
            {eyebrow}
          </p>
        )}
        <h1 className="font-heading text-[2.35rem] font-extrabold leading-[.98] tracking-[-.055em] text-[#17233d] sm:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="max-w-2xl text-[15px] leading-7 text-[#657187] sm:text-base">
            {description}
          </p>
        )}
      </div>
      {actions && (
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          {actions}
        </div>
      )}
    </div>
  );
}

