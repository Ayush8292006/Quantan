import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { MapPin, Sparkles, MessageSquare, ArrowUpRight } from 'lucide-react';

export default function MobileQuickBar() {
  const location = useLocation();

  // If on store page, store page already has its own sticky checkout bar
  if (location.pathname === '/store') return null;

  return (
    <aside aria-label="Mobile quick actions" className="fixed bottom-3 left-3 right-3 z-40 lg:hidden">
      <div className="bg-ink/95 backdrop-blur-xl text-white rounded-2xl p-2.5 shadow-2xl border-2 border-white/20 flex items-center justify-between gap-2">
        {/* Find Kiosk */}
        <Link
          to="/#locations"
          className="flex-1 flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-bold transition-colors text-center"
        >
          <MapPin className="w-3.5 h-3.5 text-q-cyan shrink-0" />
          <span className="truncate">Locate ATM</span>
        </Link>

        {/* WhatsApp Chat */}
        <a
          href="https://wa.me/918805270104"
          target="_blank"
          rel="noopener noreferrer"
          className="p-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white shrink-0 flex items-center justify-center shadow-md"
          title="WhatsApp Support"
        >
          <MessageSquare className="w-4 h-4" />
        </a>

        {/* Start Business / Store */}
        <Link
          to="/store"
          className="flex-1 flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-xl bg-gradient-to-r from-q-orange via-q-pink to-q-purple text-white text-xs font-black shadow-md text-center"
        >
          <Sparkles className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">Own a Kiosk</span>
        </Link>
      </div>
    </aside>
  );
}
