"use client";
import { useEffect, useRef, useState } from "react";
import { useCart } from "@/components/Providers";

export default function AddToCart({ id, label = "Add to cart" }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);

  const onClick = () => {
    add(id, 1);
    setAdded(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setAdded(false), 1800);
  };

  return (
    <button type="button" className={"btn" + (added ? " is-added" : "")} onClick={onClick} aria-live="polite">
      {added ? "Added" : label}{" "}
      <span className="arr">
        {added ? (
          <svg viewBox="0 0 12 12"><path d="M2 6.5l2.6 2.6L10 3.4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
        ) : (
          <svg viewBox="0 0 12 12"><path d="M1 6h10M7 2l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
        )}
      </span>
    </button>
  );
}
