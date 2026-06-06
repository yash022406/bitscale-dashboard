"use client";
import { Icon } from "@/components/Icon";
import { filterSections } from "@/lib/constants";
import { icons } from "@/lib/icons";
import { useState } from "react";

// ── Filter section row ─────────────────────────────────────────────────────────
export default function FilterSection({
  section,
}: {
  section: (typeof filterSections)[0];
}) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");

  if (section.isKeyword) {
    return (
      <div className="py-4 border-b border-[#f1f5f9]">
        <div className="flex items-center gap-2 mb-3">
          <Icon d={section.icon} size={15} className="text-[#64748b]" />
          <span className="text-[#1e293b] text-sm font-semibold">
            {section.label}
          </span>
        </div>
        <div className="flex items-center gap-2 border-b border-[#e2e8f0] pb-1">
          <Icon d={icons.search} size={13} className="text-[#94a3b8]" />
          <input
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder={section.placeholder}
            className="flex-1 text-sm text-[#374151] placeholder-[#94a3b8] outline-none bg-transparent"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="border-b border-[#f1f5f9]">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-3.5 hover:bg-[#f8fafc] transition-colors rounded px-1 -mx-1"
      >
        <div className="flex items-center gap-2">
          <Icon d={section.icon} size={15} className="text-[#64748b]" />
          <span className="text-[#1e293b] text-sm font-semibold">
            {section.label}
          </span>
        </div>
        <Icon
          d={open ? icons.chevUp : icons.chevDown}
          size={14}
          className="text-[#94a3b8]"
        />
      </button>

      {/* Placeholder hint */}
      {!open && (
        <p className="text-[#94a3b8] text-xs pb-3 pl-6">
          {section.placeholder}
        </p>
      )}

      {open && (
        <div className="pb-3 pl-6 pr-1">
          <div className="flex items-center gap-2 border border-[#e2e8f0] rounded-lg px-3 py-2 bg-[#f8fafc] focus-within:border-[#3b82f6] focus-within:bg-white transition-all">
            <input
              autoFocus
              type="text"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder={section.placeholder}
              className="flex-1 text-sm text-[#374151] placeholder-[#94a3b8] outline-none bg-transparent"
            />
          </div>
          {value && (
            <div className="mt-2 flex flex-wrap gap-1.5">
              <span className="flex items-center gap-1 bg-[#eff6ff] border border-[#bfdbfe] text-[#3b82f6] text-xs rounded-full px-2.5 py-0.5">
                {value}
                <button
                  onClick={() => setValue("")}
                  className="ml-0.5 hover:text-[#1d4ed8]"
                >
                  ×
                </button>
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
