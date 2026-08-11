export interface DiagnosisFormValues {
  name: string;
  company: string;
  rubro: string;
  pain: string;
  email: string;
  whatsapp: string;
  interests: string[];
}

export type DiagnosisFieldErrorKey = keyof Omit<
  DiagnosisFormValues,
  "interests"
>;

export type DiagnosisFieldErrors = Partial<
  Record<DiagnosisFieldErrorKey, string>
>;

export interface DiagnosisValidationResult {
  errors: DiagnosisFieldErrors;
  canSubmit: boolean;
}

export const RUBRO_OPTIONS = [
  { value: "", label: "Seleccioná un rubro" },
  { value: "clinicas", label: "Clínicas / salud" },
  { value: "estudios", label: "Estudios profesionales" },
  { value: "comercio", label: "Comercio / retail" },
  { value: "campo", label: "Servicios de campo" },
  { value: "educacion", label: "Educación / academias" },
  { value: "otro", label: "Otro" },
] as const;
