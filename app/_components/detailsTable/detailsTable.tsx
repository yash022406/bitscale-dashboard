"use client";
import { Icon } from "@/components/Icon";
import DetailsTableRow from "./girdRow";
import { icons } from "@/lib/icons";
import { useState } from "react";
import { grids } from "@/lib/constants";
import SwitchTabs from "@/components/SwitchTabs";

export default function DetailsTable() {
  const [activeTab, setActiveTab] = useState<"grids" | "starred">("grids");
  const [search, setSearch] = useState("");

  const filtered = grids.filter((g) =>
    g.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-white rounded-xl overflow-hidden">
      {/* Tabs + search — stacks vertically on mobile */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between px-4 pt-3 gap-2">
        {/* Tabs */}
        <SwitchTabs
          tabs={["grids", "starred"]}
          activeTab={activeTab}
          onTabChange={(tab) => setActiveTab(tab as "grids" | "starred")}
        />

        {/* Search + view toggle */}
        <div className="flex items-center gap-2 pb-2">
          <div className="flex items-center gap-2 bg-[#f8fafc] border border-[#e2e8f0] rounded-lg px-3 py-1.5 w-full sm:w-56 focus-within:border-[#3b82f6] focus-within:bg-white transition-all">
            <Icon
              d={icons.search}
              size={13}
              className="text-[#94a3b8] flex-shrink-0"
            />
            <input
              type="text"
              placeholder="Search grids and workbooks..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-transparent text-[#374151] text-xs placeholder-[#94a3b8] outline-none w-full"
            />
          </div>
          <button className="w-8 h-8 flex-shrink-0 flex items-center justify-center rounded-lg border border-[#e2e8f0] hover:bg-[#f8fafc] transition-colors">
            <Icon d={icons.rows} size={14} className="text-[#94a3b8]" />
          </button>
        </div>
      </div>

      {/* Table — horizontally scrollable on mobile */}
      <div className="overflow-x-auto">
        <table className="min-w-[600px] w-full">
          <thead>
            <tr className="border-b border-[#f1f5f9]">
              <th className="w-8 pl-3" />
              <th className="w-7" />
              <th className="w-8" />
              <th className="py-2.5 pr-4 text-left">
                <button className="flex items-center gap-1 text-[#374151] text-xs font-semibold hover:text-[#0f172a] transition-colors">
                  Name
                  <Icon d={icons.sortUp} size={11} className="text-[#64748b]" />
                </button>
              </th>
              <th className="py-2.5 w-44 text-left">
                <span className="text-[#94a3b8] text-xs font-semibold">
                  Edited by
                </span>
              </th>
              <th className="py-2.5 w-32 text-left">
                <span className="text-[#94a3b8] text-xs font-semibold">
                  Last edited
                </span>
              </th>
              <th className="py-2.5 w-14 pr-4 text-left">
                <span className="text-[#94a3b8] text-xs font-semibold">
                  Actions
                </span>
              </th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((grid, i) => (
              <DetailsTableRow
                key={grid.id}
                grid={grid}
                isLast={i === filtered.length - 1}
              />
            ))}
            {filtered.length === 0 && (
              <tr>
                <td
                  colSpan={7}
                  className="py-12 text-center text-[#94a3b8] text-sm"
                >
                  No grids match your search.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
