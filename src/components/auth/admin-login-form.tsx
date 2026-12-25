"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, Eye, EyeOff, KeyRound, Lock } from "lucide-react";
import { useDemo } from "@/components/providers/demo-provider";
import { useToast } from "@/components/shared/toast-provider";
import { useLocale } from "@/components/public/locale-provider";
import { CRM_LABELS } from "@/lib/i18n/crm-labels";
import { formatMessage } from "@/lib/i18n";
import { MaskButton } from "@/components/ui/mask-button";
import { Input } from "@/components/ui/input";
import { DEMO_CREDENTIALS } from "@/lib/demo/demo-session";
import {
  adminLoginSchema,
  type AdminLoginInput,
} from "@/lib/validation/auth";

export function AdminLoginForm() {
  const router = useRouter();
  const { signIn, session, hydrated } = useDemo();
  const { notify } = useToast();
  const { locale } = useLocale();
  const labels = CRM_LABELS[locale].login;
  const [showPassword, setShowPassword] = React.useState(false);
  const [authError, setAuthError] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (hydrated && session) {
      router.replace("/admin");
    }
  }, [hydrated, session, router]);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<AdminLoginInput>({
    resolver: zodResolver(adminLoginSchema),
    defaultValues: { email: "", password: "" },
    mode: "onSubmit",
  });

  const fillDemo = () => {
    setValue("email", DEMO_CREDENTIALS.email, { shouldValidate: true });
    setValue("password", DEMO_CREDENTIALS.password, { shouldValidate: true });
    setAuthError(null);
  };

  const onSubmit = (values: AdminLoginInput) => {
    const created = signIn(values.email, values.password);
    if (!created) {
      setAuthError(labels.invalidCredentials);
      return;
    }
    setAuthError(null);
    notify({
      tone: "success",
      title: labels.signedIn,
      description: formatMessage(labels.welcome, { name: created.name }),
    });
    router.replace("/admin");
  };

  return (
    <div className="flex flex-col gap-5">
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="flex flex-col gap-4"
      >
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="admin-email"
            className="text-sm font-medium text-foreground"
          >
            {labels.emailLabel}
          </label>
          <Input
            id="admin-email"
            type="email"
            autoComplete="username"
            placeholder={labels.emailPlaceholder}
            aria-invalid={!!errors.email}
            className="h-(--control-h-lg)"
            {...register("email")}
          />
          {errors.email && (
            <p role="alert" className="text-xs font-medium text-danger">
              {errors.email.type === "too_small" ? labels.emailRequired : labels.emailInvalid}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="admin-password"
            className="text-sm font-medium text-foreground"
          >
            {labels.passwordLabel}
          </label>
          <div className="relative">
            <Input
              id="admin-password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              placeholder={labels.passwordPlaceholder}
              aria-invalid={!!errors.password}
              className="h-(--control-h-lg) pr-10"
              {...register("password")}
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? labels.hidePassword : labels.showPassword}
              aria-pressed={showPassword}
              className="absolute inset-y-0 right-0 flex w-10 items-center justify-center rounded-r-md text-muted-foreground hover:text-foreground"
            >
              {showPassword ? (
                <EyeOff className="size-4" aria-hidden="true" />
              ) : (
                <Eye className="size-4" aria-hidden="true" />
              )}
            </button>
          </div>
          {errors.password && (
            <p role="alert" className="text-xs font-medium text-danger">
              {labels.passwordLength}
            </p>
          )}
        </div>

        {authError && (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-md border border-danger/25 bg-danger-soft px-3 py-2.5 text-xs text-danger-foreground"
          >
            <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            <p>{authError}</p>
          </div>
        )}

        <MaskButton type="submit" mask="forest" size="lg" className="mt-1 w-full">
          <Lock data-icon="inline-start" aria-hidden="true" />
          {labels.signIn}
        </MaskButton>
      </form>

      <div className="flex flex-col gap-2.5 rounded-md border border-border bg-background p-3.5 text-xs">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-semibold text-foreground">
            <KeyRound className="size-3.5 text-primary" aria-hidden="true" />
            {labels.accessTitle}
          </span>
          <button
            type="button"
            onClick={fillDemo}
            className="font-medium text-primary hover:underline"
          >
            {labels.fillForm}
          </button>
        </div>
        <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 font-mono text-[11px]">
          <dt className="font-sans text-muted-foreground">{labels.email}:</dt>
          <dd className="text-foreground break-all">{DEMO_CREDENTIALS.email}</dd>
          <dt className="font-sans text-muted-foreground">{labels.password}:</dt>
          <dd className="text-foreground">{DEMO_CREDENTIALS.password}</dd>
        </dl>
      </div>
    </div>
  );
}
