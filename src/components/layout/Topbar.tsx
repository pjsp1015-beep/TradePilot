"use client";

import { Bell, Search, UserCircle } from "lucide-react";

export default function Topbar() {
  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6">

      <div className="flex items-center gap-3 w-96">
        <Search size={18} className="text-slate-500" />

        <input
          type="text"
          placeholder="Search customers, products, orders..."
          className="w-full outline-none bg-slate-100 rounded-lg px-4 py-2 text-sm"
        />
      </div>

      <div className="flex items-center gap-6">

        <button className="relative">
          <Bell size={22} />
          <span className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-red-500"></span>
        </button>

        <div className="flex items-center gap-2">
          <UserCircle size={34} />
          <div>
            <p className="font-semibold text-sm">
              TradePilot User
            </p>
            <p className="text-xs text-slate-500">
              Administrator
            </p>
          </div>
        </div>

      </div>
    </header>
  );
}