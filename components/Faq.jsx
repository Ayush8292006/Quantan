"use client";
import { useState } from "react";

export default function Faq({ items }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="acc" data-reveal="right">
      {items.map((it, i) => (
        <div key={i} className={"acc__item" + (open === i ? " is-open" : "")}>
          <button className="acc__q" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
            {it.q}<span className="acc__plus"></span>
          </button>
          <div className="acc__a"><div><p>{it.a}</p></div></div>
        </div>
      ))}
    </div>
  );
}
