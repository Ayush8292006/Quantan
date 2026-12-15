"use client";
import { useState } from "react";
import { QUANTAN, inr } from "@/lib/data";

const fill = (v, min, max) => ({ "--fill": ((v - min) / (max - min)) * 100 + "%" });

/* partner earnings calculator */
export default function Roi({ children }) {
  const M = QUANTAN.machines;
  const [model, setModel] = useState("pro");
  const [prints, setPrints] = useState(350);
  const [color, setColor] = useState(25);
  const [bw, setBw] = useState(3.5);
  const [clr, setClr] = useState(12);

  const cfg = M[model];
  const total = prints * 30;
  const colorShare = model === "spark" ? 0 : color / 100;
  const colorPages = Math.round(total * colorShare);
  const bwPages = total - colorPages;
  const revenue = bwPages * bw + colorPages * clr;
  const consumables = bwPages * cfg.bw + colorPages * cfg.color;
  const power = 120;
  const net = Math.max(0, revenue - consumables - power);
  const payback = net > 0 ? cfg.price / net : 0;

  return (
    <div className="roi__grid">
      <div className="roi__controls" data-reveal="left" data-delay=".1">
        <div className="seg" role="group" aria-label="Model">
          {["spark", "pro", "ultra"].map((k) => (
            <button key={k} type="button" data-model={k} aria-pressed={model === k} onClick={() => setModel(k)}>{QUANTAN.products[k].short}</button>
          ))}
        </div>
        <div className="range"><label htmlFor="roi-prints">Prints per day <output>{prints.toLocaleString("en-IN")}</output></label><input id="roi-prints" type="range" min="50" max="1500" step="10" value={prints} style={fill(prints, 50, 1500)} onChange={(e) => setPrints(+e.target.value)} /></div>
        <div className="range" style={{ opacity: model === "spark" ? 0.35 : 1 }}><label htmlFor="roi-color">Colour share <output>{model === "spark" ? "n/a" : color + "%"}</output></label><input id="roi-color" type="range" min="0" max="80" step="5" value={color} style={fill(color, 0, 80)} onChange={(e) => setColor(+e.target.value)} /></div>
        <div className="range"><label htmlFor="roi-bw">Price per B/W page <output>₹{bw.toFixed(1)}</output></label><input id="roi-bw" type="range" min="1" max="6" step="0.5" value={bw} style={fill(bw, 1, 6)} onChange={(e) => setBw(+e.target.value)} /></div>
        <div className="range"><label htmlFor="roi-clr">Price per colour page <output>₹{clr.toFixed(0)}</output></label><input id="roi-clr" type="range" min="5" max="30" step="1" value={clr} style={fill(clr, 5, 30)} onChange={(e) => setClr(+e.target.value)} /></div>
      </div>
      <div className="roi__out" data-reveal="right" data-delay=".1">
        <small>Estimated monthly net profit</small>
        <div className="roi__big">{inr(net)}</div>
        <div className="roi__rows">
          <div><span>Monthly revenue</span><b>{inr(revenue)}</b></div>
          <div><span>Paper, toner &amp; power</span><b>{inr(consumables + power)}</b></div>
          <div><span>Projected yearly profit</span><b>{inr(net * 12)}</b></div>
          <div><span>Payback period</span><b>{payback ? payback.toFixed(1) + " months" : "—"}</b></div>
        </div>
        <p className="roi__note">Illustrative estimate based on your inputs. Actual earnings vary by location and footfall.</p>
        {children}
      </div>
    </div>
  );
}
