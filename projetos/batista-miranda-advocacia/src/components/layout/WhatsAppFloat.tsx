interface Props {
  whatsappNumber: string;
}

export default function WhatsAppFloat({ whatsappNumber }: Props) {
  const href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    "Olá, gostaria de falar com um advogado."
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com um advogado pelo WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-brand-600 px-5 py-3 text-sm font-medium text-white shadow-lg shadow-brand-900/20 transition-transform hover:scale-[1.03] hover:bg-brand-700"
    >
      <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
        <path d="M12.04 2.5c-5.28 0-9.56 4.28-9.56 9.56 0 1.69.44 3.33 1.28 4.78L2.5 21.5l4.83-1.27a9.5 9.5 0 0 0 4.71 1.23h.01c5.28 0 9.56-4.28 9.56-9.56S17.32 2.5 12.04 2.5Zm0 17.4h-.01a7.9 7.9 0 0 1-4.03-1.1l-.29-.17-3 .79.8-2.92-.19-.3a7.9 7.9 0 0 1-1.21-4.14c0-4.37 3.56-7.93 7.93-7.93a7.9 7.9 0 0 1 7.93 7.93c0 4.38-3.56 7.94-7.93 7.94Zm4.34-5.94c-.24-.12-1.4-.69-1.62-.77-.22-.08-.37-.12-.53.12-.16.24-.6.77-.74.93-.14.16-.27.18-.5.06-.24-.12-1-.37-1.9-1.17-.7-.63-1.18-1.4-1.31-1.64-.14-.24-.01-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.53-1.28-.73-1.76-.19-.46-.39-.4-.53-.4h-.45c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.7 2.6 4.12 3.64.58.25 1.03.4 1.38.51.58.18 1.11.16 1.53.1.47-.07 1.4-.57 1.6-1.12.2-.55.2-1.02.14-1.12-.06-.1-.22-.16-.46-.28Z" />
      </svg>
      <span>Falar com um advogado</span>
    </a>
  );
}
