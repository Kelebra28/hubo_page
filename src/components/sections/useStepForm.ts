"use client";

import { useState, type FormEvent } from "react";

type Values = Record<string, string>;

/** Guarda lo capturado en cada paso y avanza; en el último entrega todos los valores. */
export function useStepForm(total: number, onComplete: (values: Values) => void) {
  const [step, setStep] = useState(0);
  const [values, setValues] = useState<Values>({});
  const isLast = step === total - 1;

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next = { ...values };
    for (const [name, value] of new FormData(event.currentTarget)) next[name] = String(value);
    setValues(next);
    if (isLast) onComplete(next);
    else setStep(step + 1);
  };

  const back = () => setStep(Math.max(0, step - 1));

  return { step, isLast, submit, back, values };
}
