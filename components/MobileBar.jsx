"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { smoothTo } from "@/lib/ui";

export default function MobileBar() {
  const isHome = usePathname() === "/";
  return (
    <nav className="mbar" aria-label="Quick actions">
      <Link className="mbar__a" href="/#network" onClick={(e) => { if (isHome && smoothTo("#network")) e.preventDefault(); }}>Find a kiosk</Link>
      <Link className="mbar__b" href="/partner">Own a kiosk</Link>
    </nav>
  );
}
