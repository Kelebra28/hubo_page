export type Faq = { question: string; answer: string };
export type Item = { title: string; text: string; href?: string };
export type Heading = { eyebrow: string; title: string; text?: string };
export type Action = { label: string; href: string };

export type ChoiceIcon = "sell" | "rent" | "buy" | "team" | "info" | "start";
/** Opción del formulario de contacto: el título viaja en el mensaje y la pista cambia el ejemplo del mensaje. */
export type ContactChoice = { title: string; text: string; icon: ChoiceIcon; hint: string };
