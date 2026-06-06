"use client";
import { Icon } from "@/components/Icon";
import { grids } from "@/lib/constants";
import { icons } from "@/lib/icons";
import { useState } from "react";
import LatestCard from "./latestCard";
import DemoCard from "./demoCard";
import GridRow from "./girdRow";
import AppModal from "@/components/AppModal";
import FindPeopleModal from "./findPeopleModal/findPeople";

export default function MainSection() {
  const [activeTab, setActiveTab] = useState<"grids" | "starred">("grids");
  const [search, setSearch] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filtered = grids.filter((g) =>
    g.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&display=swap');`}</style>

      <div
        className="h-full w-full overflow-y-auto bg-white p-6"
        style={{ fontFamily: "'DM Sans', sans-serif" }}
      >
        {/* ── Header ── */}
        <div className="flex items-start justify-between mb-6">
          <div>
            <h1 className="text-[#0f172a] text-2xl font-bold tracking-tight">
              Welcome back, Yash!
            </h1>
            <p className="text-[#64748b] text-sm mt-0.5">
              Here's your daily scoop on Bitscale!
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button className="flex items-center gap-1.5 bg-white border border-[#e2e8f0] hover:border-[#cbd5e1] hover:bg-[#f8fafc] rounded-lg px-3.5 py-2 transition-all group shadow-sm">
              <Icon
                d={icons.building}
                size={14}
                className="text-[#64748b] group-hover:text-[#374151]"
              />
              <span className="text-[#374151] text-sm font-medium">
                Find Companies
              </span>
            </button>
            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-1.5 cursor-pointer bg-white border border-[#e2e8f0] hover:border-[#cbd5e1] hover:bg-[#f8fafc] rounded-lg px-3.5 py-2 transition-all group shadow-sm"
            >
              <Icon
                d={icons.users}
                size={14}
                className="text-[#64748b] group-hover:text-[#374151]"
              />
              <span className="text-[#374151] text-sm font-medium">
                Find People
              </span>
            </button>
            <button className="flex items-center gap-1.5 bg-[#1d4ed8] hover:bg-[#2563eb] text-white rounded-lg px-3.5 py-2 transition-colors shadow-md shadow-blue-200">
              <Icon d={icons.plus} size={14} className="text-white" />
              <span className="text-sm font-semibold">New Grid</span>
            </button>
          </div>
        </div>

        {/* ── Top cards ── */}
        <div className="flex gap-4 mb-6">
          <LatestCard />
          <DemoCard />
        </div>

        {/* ── Grids table section ── */}
        <div className="bg-white rounded-xl overflow-hidden">
          {/* Tabs + search bar */}
          <div className="flex items-center justify-between px-4 pt-3">
            {/* Tabs */}
            <div className="flex items-center gap-1">
              {(["grids", "starred"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-3 pb-2.5 pt-1 text-sm font-medium transition-all relative capitalize ${
                    activeTab === tab
                      ? "text-[#0f172a]"
                      : "text-[#94a3b8] hover:text-[#64748b]"
                  }`}
                >
                  {tab === "grids" ? "My Grids" : "Starred"}
                  {activeTab === tab && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#3b82f6] rounded-t-full" />
                  )}
                </button>
              ))}
            </div>

            {/* Search + view toggle */}
            <div className="flex items-center gap-2 pb-2">
              <div className="flex items-center gap-2 bg-[#f8fafc] border border-[#e2e8f0] rounded-lg px-3 py-1.5 w-56 group focus-within:border-[#3b82f6] focus-within:bg-white transition-all">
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
              <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-[#e2e8f0] hover:bg-[#f8fafc] transition-colors">
                <Icon d={icons.rows} size={14} className="text-[#94a3b8]" />
              </button>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#f1f5f9]">
                  <th className="w-8 pl-3" />
                  <th className="w-7" />
                  <th className="w-8" />
                  <th className="py-2.5 pr-4 text-left">
                    <button className="flex items-center gap-1 text-[#374151] text-xs font-semibold hover:text-[#0f172a] transition-colors">
                      Name
                      <Icon
                        d={icons.sortUp}
                        size={11}
                        className="text-[#64748b]"
                      />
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
                  <GridRow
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
      </div>
      <AppModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <FindPeopleModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />
      </AppModal>
    </>
  );
}
