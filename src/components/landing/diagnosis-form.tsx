"use client";

import * as React from "react";
import { AGENTS, PACKS } from "@/lib/catalog/data";
import {
  RUBRO_OPTIONS,
  type DiagnosisFieldErrorKey,
  type DiagnosisFieldErrors,
  type DiagnosisFormValues,
} from "@/lib/form/types";
import { validateDiagnosisForm } from "@/lib/form/validate";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const EMPTY_VALUES: DiagnosisFormValues = {
  name: "",
  company: "",
  rubro: "",
  pain: "",
  email: "",
  whatsapp: "",
  interests: [],
};

const INTEREST_OPTIONS = [
  ...AGENTS.map((item) => ({ id: item.id, name: item.name, kind: "Agente" as const })),
  ...PACKS.map((item) => ({ id: item.id, name: item.name, kind: "Pack" as const })),
];

const CONTACT_EMAIL = "hola@trama.demo";

const fieldClassName =
  "w-full border-hard bg-canvas px-3 py-3 text-base text-ink shadow-neo-sm placeholder:text-ink/40 disabled:opacity-60";

const labelClassName = "label-ui mb-2 block text-ink";

function buildMailto(values: DiagnosisFormValues): string {
  const rubroLabel =
    RUBRO_OPTIONS.find((o) => o.value === values.rubro)?.label ?? values.rubro;
  const interestNames = values.interests
    .map((id) => INTEREST_OPTIONS.find((o) => o.id === id)?.name ?? id)
    .join(", ");

  const body = [
    `Nombre: ${values.name}`,
    `Empresa: ${values.company}`,
    `Rubro: ${rubroLabel}`,
    `Qué se traba: ${values.pain}`,
    values.email ? `Email: ${values.email}` : null,
    values.whatsapp ? `WhatsApp: ${values.whatsapp}` : null,
    interestNames ? `Intereses: ${interestNames}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  const params = new URLSearchParams({
    subject: `Diagnóstico Trama — ${values.company}`,
    body,
  });

  return `mailto:${CONTACT_EMAIL}?${params.toString()}`;
}

export function DiagnosisForm() {
  const [values, setValues] = React.useState<DiagnosisFormValues>(EMPTY_VALUES);
  const [errors, setErrors] = React.useState<DiagnosisFieldErrors>({});
  const [submitted, setSubmitted] = React.useState(false);
  const [mailtoHref, setMailtoHref] = React.useState<string | null>(null);

  function updateField<K extends keyof DiagnosisFormValues>(
    key: K,
    value: DiagnosisFormValues[K],
  ) {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (key !== "interests" && errors[key as DiagnosisFieldErrorKey]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key as DiagnosisFieldErrorKey];
        return next;
      });
    }
  }

  function toggleInterest(id: string) {
    setValues((prev) => {
      const has = prev.interests.includes(id);
      return {
        ...prev,
        interests: has
          ? prev.interests.filter((x) => x !== id)
          : [...prev.interests, id],
      };
    });
  }

  function validateField(key: DiagnosisFieldErrorKey) {
    const result = validateDiagnosisForm(values);
    setErrors((prev) => {
      const next = { ...prev };
      if (result.errors[key]) {
        next[key] = result.errors[key];
      } else {
        delete next[key];
      }
      // email/whatsapp share a cross-field rule
      if (key === "email" || key === "whatsapp") {
        if (result.errors.email) next.email = result.errors.email;
        else delete next.email;
        if (result.errors.whatsapp) next.whatsapp = result.errors.whatsapp;
        else delete next.whatsapp;
      }
      return next;
    });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const result = validateDiagnosisForm(values);
    setErrors(result.errors);
    if (!result.canSubmit) return;

    setMailtoHref(buildMailto(values));
    setSubmitted(true);
  }

  function handleReset() {
    setValues(EMPTY_VALUES);
    setErrors({});
    setMailtoHref(null);
    setSubmitted(false);
  }

  return (
    <section
      id="diagnostico"
      aria-labelledby="diagnostico-heading"
      className="scroll-mt-24 border-t-2 border-border bg-section"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-2xl">
          <p className="label-ui text-ink/55">Diagnóstico</p>
          <h2
            id="diagnostico-heading"
            className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl"
          >
            Pedí tu diagnóstico
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink/75 sm:text-lg">
            Contanos dónde se te traba la operación. En 48 hs hábiles te
            devolvemos un mapa de agentes y el siguiente paso — sin pitch
            genérico.
          </p>

          {submitted ? (
            <div
              className="mt-10 border-hard bg-canvas p-6 shadow-neo sm:p-8"
              role="status"
              aria-live="polite"
            >
              <p className="label-ui inline-flex border-hard bg-green px-2.5 py-1 text-ink">
                Listo
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight">
                Recibimos tu pedido
              </h3>
              <p className="mt-3 text-ink/80">
                Gracias, {values.name.trim() || "equipo"}. Vamos a revisar lo de{" "}
                <span className="font-medium text-ink">
                  {values.company.trim() || "tu empresa"}
                </span>{" "}
                y te escribimos por el canal que nos dejaste.
              </p>
              <ul className="mt-4 list-inside list-disc space-y-1 text-sm text-ink/70">
                <li>Revisión manual del cuello de botella que contaste</li>
                <li>Propuesta de agentes / pack alineada a tu rubro</li>
                <li>Respuesta en hasta 48 hs hábiles</li>
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                {mailtoHref ? (
                  <a
                    href={mailtoHref}
                    className={cn(buttonVariants({ variant: "primary" }))}
                  >
                    Abrir email de respaldo
                  </a>
                ) : null}
                <Button type="button" variant="outline" onClick={handleReset}>
                  Enviar otro pedido
                </Button>
              </div>
              <p className="mt-4 text-xs text-ink/50">
                Demo sin CRM: el envío es simulado. Si querés, usá el mail de
                respaldo para copiar el mensaje.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="mt-10 space-y-6 border-hard bg-canvas p-6 shadow-neo sm:p-8"
            >
              <div className="grid gap-6 sm:grid-cols-2">
                <Field
                  id="diag-name"
                  label="Nombre"
                  error={errors.name}
                  required
                >
                  <input
                    id="diag-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={values.name}
                    onChange={(e) => updateField("name", e.target.value)}
                    onBlur={() => validateField("name")}
                    className={cn(fieldClassName, errors.name && "border-pink")}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "diag-name-error" : undefined}
                  />
                </Field>

                <Field
                  id="diag-company"
                  label="Empresa"
                  error={errors.company}
                  required
                >
                  <input
                    id="diag-company"
                    name="company"
                    type="text"
                    autoComplete="organization"
                    value={values.company}
                    onChange={(e) => updateField("company", e.target.value)}
                    onBlur={() => validateField("company")}
                    className={cn(
                      fieldClassName,
                      errors.company && "border-pink",
                    )}
                    aria-invalid={Boolean(errors.company)}
                    aria-describedby={
                      errors.company ? "diag-company-error" : undefined
                    }
                  />
                </Field>
              </div>

              <Field
                id="diag-rubro"
                label="Rubro"
                error={errors.rubro}
                required
              >
                <select
                  id="diag-rubro"
                  name="rubro"
                  value={values.rubro}
                  onChange={(e) => updateField("rubro", e.target.value)}
                  onBlur={() => validateField("rubro")}
                  className={cn(fieldClassName, errors.rubro && "border-pink")}
                  aria-invalid={Boolean(errors.rubro)}
                  aria-describedby={errors.rubro ? "diag-rubro-error" : undefined}
                >
                  {RUBRO_OPTIONS.map((opt) => (
                    <option key={opt.value || "empty"} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </Field>

              <Field
                id="diag-pain"
                label="¿Qué se te traba hoy?"
                error={errors.pain}
                required
              >
                <textarea
                  id="diag-pain"
                  name="pain"
                  rows={4}
                  value={values.pain}
                  onChange={(e) => updateField("pain", e.target.value)}
                  onBlur={() => validateField("pain")}
                  placeholder="Ej.: se nos pierden los turnos en WhatsApp y nadie da seguimiento a cobros."
                  className={cn(
                    fieldClassName,
                    "min-h-[120px] resize-y",
                    errors.pain && "border-pink",
                  )}
                  aria-invalid={Boolean(errors.pain)}
                  aria-describedby={errors.pain ? "diag-pain-error" : undefined}
                />
              </Field>

              <div className="grid gap-6 sm:grid-cols-2">
                <Field
                  id="diag-email"
                  label="Email"
                  error={errors.email}
                  hint="Email o WhatsApp — al menos uno"
                >
                  <input
                    id="diag-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    value={values.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    onBlur={() => validateField("email")}
                    className={cn(fieldClassName, errors.email && "border-pink")}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={
                      errors.email
                        ? "diag-email-error"
                        : "diag-email-hint"
                    }
                  />
                </Field>

                <Field
                  id="diag-whatsapp"
                  label="WhatsApp"
                  error={errors.whatsapp}
                >
                  <input
                    id="diag-whatsapp"
                    name="whatsapp"
                    type="tel"
                    autoComplete="tel"
                    inputMode="tel"
                    value={values.whatsapp}
                    onChange={(e) => updateField("whatsapp", e.target.value)}
                    onBlur={() => validateField("whatsapp")}
                    placeholder="+54 11 …"
                    className={cn(
                      fieldClassName,
                      errors.whatsapp && "border-pink",
                    )}
                    aria-invalid={Boolean(errors.whatsapp)}
                    aria-describedby={
                      errors.whatsapp ? "diag-whatsapp-error" : undefined
                    }
                  />
                </Field>
              </div>

              <fieldset>
                <legend className={labelClassName}>
                  Intereses{" "}
                  <span className="normal-case tracking-normal text-ink/50">
                    (opcional)
                  </span>
                </legend>
                <p className="mb-3 text-sm text-ink/65">
                  Marcá agentes o packs que te interesen. No bloquea el envío.
                </p>
                <div className="flex flex-wrap gap-2">
                  {INTEREST_OPTIONS.map((opt) => {
                    const selected = values.interests.includes(opt.id);
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => toggleInterest(opt.id)}
                        aria-pressed={selected}
                        className={cn(
                          "label-ui border-hard px-3 py-2 text-[0.65rem] transition-all duration-150",
                          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink focus-visible:ring-offset-2 focus-visible:ring-offset-canvas",
                          selected
                            ? "bg-pink text-ink shadow-neo-sm"
                            : "bg-section text-ink/80 hover:bg-green/40 hover:text-ink",
                        )}
                      >
                        <span className="opacity-60">{opt.kind}</span>
                        <span className="ml-1.5">{opt.name}</span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <div className="flex flex-col gap-3 border-t-2 border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-ink/60">
                  Sin spam. Solo el diagnóstico y el siguiente paso.
                </p>
                <Button type="submit" variant="primary" size="lg">
                  Pedir diagnóstico
                </Button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export { DiagnosisForm as DiagnosisSection };

function Field({
  id,
  label,
  error,
  hint,
  required,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className={labelClassName}>
        {label}
        {required ? (
          <span className="ml-1 text-pink" aria-hidden="true">
            *
          </span>
        ) : null}
      </label>
      {children}
      {hint && !error ? (
        <p id={`${id}-hint`} className="mt-1.5 text-xs text-ink/55">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p
          id={`${id}-error`}
          role="alert"
          className="mt-1.5 text-sm font-medium text-pink"
        >
          {error}
        </p>
      ) : null}
    </div>
  );
}
