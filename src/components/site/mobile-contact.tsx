"use client";

import { AnimatePresence, motion } from "framer-motion";
import { MessageSquareText, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useLanguage } from "@/components/site/language-provider";
import { WhatsAppIcon } from "@/components/site/primitives";
import { whatsappUrl } from "@/lib/i18n";
import { PHONES } from "@/lib/site";

export function MobileContact() {
  const [open, setOpen] = useState(false);
  const { t, lang } = useLanguage();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const label = lang === "ar" ? "تواصل معنا" : "Contact Us";
  const formLabel = lang === "ar" ? "نموذج التواصل" : "Contact Form";

  return (
    <div className="fixed bottom-4 inset-e-4 z-40 flex flex-col items-end gap-2.5 md:hidden">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            role="menu"
            aria-label={label}
            className="flex w-60 flex-col gap-1.5 rounded-2xl border border-border bg-card/95 p-2 shadow-2xl shadow-black/25 backdrop-blur-xl"
          >
            {PHONES.map((p) => (
              <a
                key={p.raw}
                href={`tel:${p.intl}`}
                onClick={() => setOpen(false)}
                role="menuitem"
                className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-bold text-foreground transition-colors hover:bg-accent hover:text-brand"
              >
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-brand">
                  <Phone className="size-4" />
                </span>
                <span dir="ltr" className="font-mono">
                  {p.raw}
                </span>
              </a>
            ))}

            <a
              href={whatsappUrl(lang)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              role="menuitem"
              className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-bold text-foreground transition-colors hover:bg-[#1da851]/10 hover:text-[#147a3d] dark:hover:text-[#4ade80]"
            >
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#1da851]/15 text-[#1da851]">
                <WhatsAppIcon className="size-4" />
              </span>
              <span>{t.contact.waTitle}</span>
            </a>

            <a
              href="#contact"
              onClick={() => setOpen(false)}
              role="menuitem"
              className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-bold text-foreground transition-colors hover:bg-accent hover:text-brand"
            >
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-surface text-foreground/80">
                <MessageSquareText className="size-4" />
              </span>
              <span>{formLabel}</span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? t.nav.closeMenu : label}
        whileTap={{ scale: 0.94 }}
        className="inline-flex h-12 items-center gap-2 rounded-2xl bg-brand px-4 text-sm font-extrabold text-white shadow-xl shadow-brand/40 transition-colors hover:bg-brand-dark"
      >
        {open ? (
          <X className="size-5" aria-hidden="true" />
        ) : (
          <Phone className="size-5" aria-hidden="true" />
        )}
        <span>{label}</span>
      </motion.button>
    </div>
  );
}
