"use client";

import Link from "next/link";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import type { Field, Step } from "@/content/valuation";
import { openValuationLead } from "@/lib/lead";
import { useStepForm } from "./useStepForm";

type Props = { steps: Step[]; greeting: string; privacyHref: string };

function FieldInput({ field, value }: { field: Field; value?: string }) {
  const id = `campo-${field.name}`;
  if (field.kind === "choice") {
    return (
      <fieldset className="choice">
        <legend>{field.label}</legend>
        <div className="choice-options">
          {field.options.map((option, index) => (
            <label key={option}>
              <input type="radio" name={field.name} value={option} defaultChecked={value === option} required={field.required && index === 0} />
              <span>{option}</span>
            </label>
          ))}
        </div>
      </fieldset>
    );
  }
  return (
    <div className="form-row">
      <label htmlFor={id}>{field.label}</label>
      {field.kind === "note" ? (
        <textarea id={id} name={field.name} rows={3} placeholder={field.placeholder} defaultValue={value} />
      ) : (
        <input
          id={id}
          name={field.name}
          type={field.type ?? "text"}
          inputMode={field.type === "number" ? "numeric" : undefined}
          min={field.type === "number" ? 0 : undefined}
          placeholder={field.placeholder}
          autoComplete={field.autoComplete}
          required={field.required}
          defaultValue={value}
        />
      )}
    </div>
  );
}

export function StepForm({ steps, greeting, privacyHref }: Props) {
  const labels = steps.flatMap(({ fields }) => fields.map(({ name, label }) => ({ name, label })));
  const { step, isLast, submit, back, values } = useStepForm(steps.length, (data) =>
    openValuationLead(greeting, labels.map(({ name, label }) => ({ label, value: data[name] ?? "" }))),
  );
  const current = steps[step];

  return (
    <form className="step-form" onSubmit={submit} aria-labelledby="paso-actual">
      <ol className="step-progress" aria-label="Pasos">
        {steps.map(({ title }, index) => (
          <li key={title} aria-current={index === step ? "step" : undefined} className={index < step ? "done" : undefined}>
            <span>{index + 1}</span> {title}
          </li>
        ))}
      </ol>
      <h2 id="paso-actual" className="step-title">
        <small>Paso {step + 1} de {steps.length}</small> {current.title}
      </h2>
      <div className="step-fields" key={step}>
        {current.fields.map((field) => <FieldInput key={field.name} field={field} value={values[field.name]} />)}
        {isLast && (
          <label className="form-consent">
            <input type="checkbox" required />
            <span>He leído el <Link href={privacyHref} target="_blank">aviso de privacidad</Link>.</span>
          </label>
        )}
      </div>
      <div className="step-actions">
        {step > 0 && <button type="button" className="btn btn-ghost" onClick={back}>Atrás</button>}
        {isLast ? (
          <button type="submit" className="btn btn-whatsapp"><WhatsAppIcon /> Enviar a Hugo por WhatsApp</button>
        ) : (
          <button type="submit" className="btn btn-lamp">Continuar</button>
        )}
      </div>
      {isLast && <p className="form-note">Se abrirá WhatsApp con tus respuestas para que se las envíes a Hugo.</p>}
    </form>
  );
}
