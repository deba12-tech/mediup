import { notFound } from "next/navigation";
import { MaskButton, type MaskButtonMask, type MaskButtonVariant } from "@/components/ui/mask-button";

const masks: MaskButtonMask[] = ["nature", "urban", "forest"];
const variants: MaskButtonVariant[] = ["primary", "secondary"];

export default function MaskButtonPreviewPage() {
  if (process.env.NODE_ENV !== "development") notFound();

  return (
    <main id="main-content" className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-6 py-12">
      <header>
        <p className="text-xs font-semibold tracking-widest text-primary uppercase">Internal component preview</p>
        <h1 className="mt-2 font-heading text-3xl font-semibold">Mask Button</h1>
        <p className="mt-2 text-sm text-muted-foreground">Hover, focus with Tab, and activate with Enter or Space to inspect the sprite masks.</p>
      </header>
      {variants.map((variant) => (
        <section key={variant} className="flex flex-col gap-4">
          <h2 className="font-heading text-xl font-semibold capitalize">{variant}</h2>
          <div className="grid gap-3 sm:grid-cols-3">
            {masks.map((mask) => (
              <div key={mask} className="flex min-h-32 flex-col items-start justify-between gap-4 border border-border bg-surface p-4">
                <p className="text-xs font-medium text-muted-foreground">{mask}</p>
                <MaskButton mask={mask} variant={variant}>Explore {mask}</MaskButton>
              </div>
            ))}
          </div>
        </section>
      ))}
      <section className="flex flex-col gap-4">
        <h2 className="font-heading text-xl font-semibold">Sizes</h2>
        <div className="flex flex-wrap items-center gap-3 border border-border bg-surface p-5">
          <MaskButton size="sm">Small</MaskButton>
          <MaskButton size="md">Medium</MaskButton>
          <MaskButton size="lg">Large</MaskButton>
        </div>
      </section>
    </main>
  );
}
