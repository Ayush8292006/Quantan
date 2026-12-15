"use client";
import { useEffect, useState } from "react";

export default function Year() {
  const [y, setY] = useState("2026");
  useEffect(() => setY(String(new Date().getFullYear())), []);
  return <span data-year>{y}</span>;
}
