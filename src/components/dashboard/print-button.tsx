"use client";

import { FiPrinter } from "react-icons/fi";

/** Triggers the browser print dialog (used to save the report as PDF). */
export function PrintButton() {
  return (
    <button
      onClick={() => window.print()}
      className="btn-orange flex items-center gap-2 print:hidden"
    >
      <FiPrinter /> Imprimer / Enregistrer en PDF
    </button>
  );
}
