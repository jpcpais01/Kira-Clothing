"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

export function AnnouncementBar() {
  const [visible, setVisible] = useState(true);

  return (
    <AnimatePresence initial={false}>
      {visible && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="overflow-hidden bg-ink text-cream"
        >
          <div className="container-kira relative flex items-center justify-center py-2 text-center text-xs tracking-wide sm:text-[0.8rem]">
            <p>
              Envio grátis em encomendas acima de 75€ · Trocas gratuitas em 30 dias
            </p>
            <button
              onClick={() => setVisible(false)}
              aria-label="Fechar aviso"
              className="absolute right-5 flex size-5 items-center justify-center rounded-full hover:bg-white/10"
            >
              <X className="size-3.5" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
