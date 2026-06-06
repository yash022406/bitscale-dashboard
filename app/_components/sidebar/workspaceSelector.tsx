"use client";
import { useState } from "react";
import { icons } from "@/lib/icons";
import { Icon } from "@/components/Icon";
export default function WorkspaceSelector() {
  const [open, setOpen] = useState(false);
  return (
    <button
      onClick={() => setOpen(!open)}
      className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg hover:bg-[#1e2432] transition-colors group"
    >
      <div className="w-7 h-7 rounded-md bg-gradient-to-br from-[#3b82f6] to-[#6366f1] flex items-center justify-center flex-shrink-0">
        <span className="text-white text-[10px] font-bold">G</span>
      </div>
      <span className="flex-1 text-left text-sm font-medium text-black truncate">
        GTM Spaces
      </span>
      <Icon
        d={icons.chevronDown}
        size={14}
        className="text-[#64748b] group-hover:text-[#94a3b8] transition-colors"
      />
    </button>
  );
}
