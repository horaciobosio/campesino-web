// How companies reach Campesino about a solution. Set `email` (and optionally `whatsapp`,
// digits only with country code, such as 5491112345678) and every "Hablemos" button uses
// it; while both are empty, the buttons open the GitHub profile instead.
export const contact = {
  email: '',
  whatsapp: '',
  fallback: 'https://github.com/horaciobosio',
};

export function contactHref(subject = 'Quiero hablar de un proyecto') {
  if (contact.email) return `mailto:${contact.email}?subject=${encodeURIComponent(subject)}`;
  if (contact.whatsapp) return `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(subject)}`;
  return contact.fallback;
}
