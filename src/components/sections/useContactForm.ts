"use client";

import { useState, type FormEvent } from "react";
import { contactLeadUrl, openContactLead, validateContact, type ContactErrors, type ContactValues } from "@/lib/lead";

const readValues = (form: HTMLFormElement): ContactValues => {
  const data = new FormData(form);
  const text = (name: string) => String(data.get(name) ?? "");
  return { need: text("need"), name: text("name"), phone: text("phone"), message: text("message"), consent: data.has("consent") };
};

/** Valida en el envío, lleva el foco al primer error y, si todo está bien, abre WhatsApp con el mensaje armado. */
export function useContactForm() {
  const [errors, setErrors] = useState<ContactErrors>({});
  const [need, setNeed] = useState("");
  const [sentUrl, setSentUrl] = useState("");

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const values = readValues(form);
    const found = validateContact(values);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    const url = contactLeadUrl(values);
    openContactLead(url);
    setSentUrl(url);
  };

  const clearError = (name: keyof ContactValues) => {
    if (errors[name]) setErrors(({ [name]: _removed, ...rest }) => rest);
  };

  const choose = (value: string) => {
    setNeed(value);
    clearError("need");
  };

  const restart = () => {
    setSentUrl("");
    setNeed("");
  };

  return { errors, need, sentUrl, submit, clearError, choose, restart };
}
