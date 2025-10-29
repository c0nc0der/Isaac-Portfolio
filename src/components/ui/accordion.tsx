import * as React from "react";

export function Accordion({ children }: { children: React.ReactNode }) {
  return <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">{children}</div>;
}
export function AccordionItem({ title, children }: { title: string; children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false);
  return (
    <div>
      <button className="w-full text-left px-4 py-3 font-medium hover:bg-slate-50" onClick={() => setOpen(o => !o)}>{title}</button>
      {open && <div className="px-4 pb-4 text-sm text-slate-700">{children}</div>}
    </div>
  );
}
