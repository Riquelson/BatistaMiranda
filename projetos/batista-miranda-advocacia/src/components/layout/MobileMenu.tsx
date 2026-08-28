import { useEffect, useId, useState } from "react";

interface NavItem {
  label: string;
  href: string;
}

interface Props {
  items: NavItem[];
  cta: NavItem;
}

export default function MobileMenu({ items, cta }: Props) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Fechar menu" : "Abrir menu"}
        onClick={() => setOpen((v) => !v)}
        className="flex h-10 w-10 items-center justify-center rounded-full text-ink-800 transition-colors hover:bg-ink-100"
      >
        {open ? (
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true">
            <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        )}
      </button>

      {open && (
        <div
          id={panelId}
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navegação"
          className="fixed inset-x-0 top-14.25 z-60 flex h-[calc(100dvh-57px)] flex-col overflow-y-auto bg-ink-50 px-6 py-8"
        >
          <nav className="flex flex-1 flex-col gap-1" aria-label="Navegação principal (mobile)">
            {items.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-ink-200 py-4 font-display text-2xl text-ink-900"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href={cta.href}
            onClick={() => setOpen(false)}
            className="mt-6 rounded-full bg-brand-600 px-5 py-3 text-center text-base font-medium text-white"
          >
            {cta.label}
          </a>
        </div>
      )}
    </div>
  );
}
