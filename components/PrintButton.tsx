'use client';

import { Printer } from 'lucide-react';

/** Opens the browser's print dialog. Choose "Save as PDF" there to get a file. */
export default function PrintButton({ label = 'Print or save as PDF' }: { label?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex min-h-11 items-center gap-2 rounded-full bg-bolt px-5 py-2.5 text-sm font-bold text-ink hover:bg-bolt-600"
    >
      <Printer size={16} aria-hidden="true" /> {label}
    </button>
  );
}
