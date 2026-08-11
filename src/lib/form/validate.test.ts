import { describe, expect, it } from "vitest";
import type { DiagnosisFormValues } from "./types";
import { validateDiagnosisForm } from "./validate";

const valid: DiagnosisFormValues = {
  name: "Ana Pérez",
  company: "Clínica Norte",
  rubro: "clinicas",
  pain: "Se nos pierden los turnos en WhatsApp.",
  email: "ana@clinica.com",
  whatsapp: "",
  interests: ["pack-clinicas"],
};

describe("validateDiagnosisForm", () => {
  it("accepts a complete form with email only", () => {
    const result = validateDiagnosisForm(valid);
    expect(result.canSubmit).toBe(true);
    expect(result.errors).toEqual({});
  });

  it("accepts WhatsApp only instead of email", () => {
    const result = validateDiagnosisForm({
      ...valid,
      email: "",
      whatsapp: "+54 11 5555-1234",
    });
    expect(result.canSubmit).toBe(true);
  });

  it("requires name, company, rubro, pain", () => {
    const result = validateDiagnosisForm({
      name: "",
      company: "",
      rubro: "",
      pain: "",
      email: "a@b.com",
      whatsapp: "",
      interests: [],
    });
    expect(result.canSubmit).toBe(false);
    expect(result.errors.name).toBeTruthy();
    expect(result.errors.company).toBeTruthy();
    expect(result.errors.rubro).toBeTruthy();
    expect(result.errors.pain).toBeTruthy();
  });

  it("requires email or WhatsApp", () => {
    const result = validateDiagnosisForm({
      ...valid,
      email: "",
      whatsapp: "",
    });
    expect(result.canSubmit).toBe(false);
    expect(result.errors.email).toBeTruthy();
  });

  it("rejects invalid email when provided", () => {
    const result = validateDiagnosisForm({
      ...valid,
      email: "no-es-mail",
    });
    expect(result.canSubmit).toBe(false);
    expect(result.errors.email).toMatch(/válido/i);
  });

  it("never blocks on empty interests", () => {
    const result = validateDiagnosisForm({
      ...valid,
      interests: [],
    });
    expect(result.canSubmit).toBe(true);
  });
});
