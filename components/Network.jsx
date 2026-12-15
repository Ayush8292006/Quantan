"use client";
import { useState } from "react";
import { QUANTAN } from "@/lib/data";

/* city filter + list for the live kiosk network */
export default function Network() {
  const L = QUANTAN.locations;
  const cities = ["All", ...Array.from(new Set(L.map((l) => l.city)))];
  const [active, setActive] = useState("All");
  const rows = L.filter((l) => active === "All" || l.city === active);
  return (
    <section className="section section--cream" id="network">
      <div className="container">
        <div className="loc__top">
          <div>
            <span className="eyebrow">Live network</span>
            <h2 className="h-lg" style={{ marginTop: 22 }} data-reveal="left">Find a <em>kiosk.</em></h2>
          </div>
          <div className="pills" data-pills data-reveal="right">
            {cities.map((c) => (
              <button key={c} type="button" aria-pressed={c === active} onClick={() => setActive(c)}>{c}</button>
            ))}
          </div>
        </div>
        <ul className="locs" data-locs>
          {rows.map((l, i) => (
            <li className="loc" key={active + i}>
              <span className="loc__i">{String(i + 1).padStart(2, "0")}</span>
              <span className="loc__n">{l.name}</span>
              <span className="loc__c">{l.city} · {l.type}</span>
              <span className="loc__t">{l.model}</span>
              <span className="loc__s">{l.status}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
