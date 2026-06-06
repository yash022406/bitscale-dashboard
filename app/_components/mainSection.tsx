"use client";
import { Icon } from "@/components/Icon";
import { grids } from "@/lib/constants";
import { icons } from "@/lib/icons";
import { useState } from "react";
import LatestCard from "./latestCard";
import DemoCard from "./demoCard";
import GridRow from "./detailsTable/girdRow";
import AppModal from "@/components/AppModal";
import FindPeopleModal from "./findPeopleModal/findPeople";
import DetailsTable from "./detailsTable/detailsTable";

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
        <div className="flex flex-col md:flex-row gap-4 items-start justify-between mb-6">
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
        <div className="flex md:flex-row flex-col gap-4 mb-6">
          <LatestCard />
          <DemoCard />
        </div>

        {/* ── Grids table section ── */}
        <DetailsTable />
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
