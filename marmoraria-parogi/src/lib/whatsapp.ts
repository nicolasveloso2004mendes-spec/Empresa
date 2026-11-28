import { company } from "@/data/company";

/** Link do WhatsApp comercial com mensagem pré-preenchida. */
export function waLink(message: string) {
  return `https://wa.me/${company.whatsapp.number}?text=${encodeURIComponent(message)}`;
}

export const defaultWaMessage =
  "Olá! Conheci a Marmoraria Parogi pelo site e gostaria de solicitar um orçamento.";
