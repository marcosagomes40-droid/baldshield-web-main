
import React, { useEffect, useState } from "react";
import { X } from "lucide-react";

const STORAGE_KEY = "baldshield_blackfriday_2026_seen";

const BOLD_URL =
  "https://loja.baldshield.com/products/kit-baldshield-bold";

const VipFloatingModal = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const alreadySeen = localStorage.getItem(STORAGE_KEY);

    if (alreadySeen) return;

    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 7000);

    return () => clearTimeout(timer);
  }, []);

  const closeModal = () => {
    localStorage.setItem(STORAGE_KEY, "true");
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 px-4 py-6 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Black Friday BaldShield"
    >
      <div className="relative w-full max-w-4xl">
        <button
          type="button"
          onClick={closeModal}
          className="absolute right-3 top-3 z-20 rounded-full bg-black/80 p-2 text-white transition hover:bg-primary hover:text-black"
          aria-label="Fechar promoção"
        >
          <X size={22} />
        </button>

        <a
          href={BOLD_URL}
          onClick={closeModal}
          className="block overflow-hidden rounded-2xl border border-primary/30 shadow-[0_0_60px_rgba(255,115,0,0.25)]"
          aria-label="Comprar Kit BOLD na Black Friday"
        >
          <img
            src="/black-friday-bold-2026.png"
            alt="Black Friday BaldShield. Kit BOLD com 15% de desconto."
            className="block max-h-[85vh] w-full object-contain"
          />
        </a>
      </div>
    </div>
  );
};

export default VipFloatingModal;
