import type {
  DiagnosisFormValues,
  DiagnosisFieldErrors,
  DiagnosisValidationResult,
} from "./types";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const WHATSAPP_RE = /^[\d\s+\-()]{8,}$/;

function isBlank(value: string): boolean {
  return value.trim().length === 0;
}

/**
 * Pure validation: form values → field errors + canSubmit.
 * Interests never block submit. At least one of email or WhatsApp required.
 */
export function validateDiagnosisForm(
  values: DiagnosisFormValues,
): DiagnosisValidationResult {
  const errors: DiagnosisFieldErrors = {};

  if (isBlank(values.name)) {
    errors.name = "Ingresá tu nombre.";
  }

  if (isBlank(values.company)) {
    errors.company = "Ingresá el nombre de la empresa.";
  }

  if (isBlank(values.rubro)) {
    errors.rubro = "Seleccioná un rubro.";
  }

  if (isBlank(values.pain)) {
    errors.pain = "Contanos qué se te traba hoy.";
  }

  const email = values.email.trim();
  const whatsapp = values.whatsapp.trim();

  if (isBlank(email) && isBlank(whatsapp)) {
    errors.email = "Dejanos un email o un WhatsApp.";
    errors.whatsapp = "Dejanos un email o un WhatsApp.";
  } else {
    if (!isBlank(email) && !EMAIL_RE.test(email)) {
      errors.email = "El email no parece válido.";
    }
    if (!isBlank(whatsapp) && !WHATSAPP_RE.test(whatsapp)) {
      errors.whatsapp = "El WhatsApp no parece válido.";
    }
  }

  return {
    errors,
    canSubmit: Object.keys(errors).length === 0,
  };
}
