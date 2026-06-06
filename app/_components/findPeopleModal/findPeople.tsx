"use client";
import { Icon } from "@/components/Icon";
import { filterSections, tableColumns } from "@/lib/constants";
import { icons } from "@/lib/icons";
import FilterSection from "./filterSection";

function EmptyIllustration() {
  return (
    <svg
      width="180"
      height="180"
      viewBox="0 0 180 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="90" cy="95" r="65" fill="#EFF6FF" />
      <rect
        x="52"
        y="38"
        width="76"
        height="100"
        rx="6"
        fill="#BFDBFE"
        stroke="#93C5FD"
        strokeWidth="1.5"
      />
      <rect
        x="52"
        y="38"
        width="76"
        height="100"
        rx="6"
        fill="white"
        stroke="#BFDBFE"
        strokeWidth="1.5"
      />
      <rect
        x="72"
        y="30"
        width="36"
        height="16"
        rx="8"
        fill="#BFDBFE"
        stroke="#93C5FD"
        strokeWidth="1.5"
      />
      <rect x="78" y="33" width="24" height="10" rx="5" fill="white" />
      {[58, 78, 98, 118].map((y, i) => (
        <g key={y}>
          <rect
            x="65"
            y={y}
            width="11"
            height="11"
            rx="2"
            fill={i < 2 ? "#FCD34D" : "#E2E8F0"}
            stroke={i < 2 ? "#F59E0B" : "#CBD5E1"}
            strokeWidth="1.2"
          />
          {i < 2 && (
            <path
              d={`M${67} ${y + 5.5}l2.5 2.5 4-4`}
              stroke="white"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}
          <rect
            x="81"
            y={y + 2}
            width="34"
            height="3"
            rx="1.5"
            fill={i < 2 ? "#BFDBFE" : "#E2E8F0"}
          />
          <rect
            x="81"
            y={y + 7}
            width="22"
            height="3"
            rx="1.5"
            fill={i < 2 ? "#BFDBFE" : "#E2E8F0"}
          />
        </g>
      ))}
      <ellipse cx="45" cy="148" rx="10" ry="4" fill="#BFDBFE" opacity="0.5" />
      <rect x="38" y="115" width="14" height="32" rx="7" fill="#F97316" />
      <circle cx="45" cy="108" r="9" fill="#FED7AA" />
      <path
        d="M38 125 Q35 130 36 138"
        stroke="#F97316"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M52 125 Q55 130 54 138"
        stroke="#F97316"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <rect
        x="108"
        y="55"
        width="6"
        height="28"
        rx="2"
        fill="#FCD34D"
        transform="rotate(15 108 55)"
      />
      <path
        d="M112 82 l3 7 -6 0 z"
        fill="#F87171"
        transform="rotate(15 108 55)"
      />
      <path d="M25 140 Q20 125 35 120 Q30 135 25 140z" fill="#86EFAC" />
      <path d="M155 145 Q165 130 150 120 Q155 135 155 145z" fill="#86EFAC" />
      <path d="M148 150 Q162 140 158 125 Q150 138 148 150z" fill="#4ADE80" />
    </svg>
  );
}

interface FindPeopleModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function FindPeopleModal({
  isOpen,
  onClose,
}: FindPeopleModalProps) {
  if (!isOpen) return null;

  return (
    <>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap');`}</style>

      {/* Backdrop */}
      <div
        className="fixed inset-0 z-50 bg-black/50 flex items-start sm:items-center justify-center p-2 sm:p-4 overflow-y-auto"
        onClick={onClose}
        style={{ fontFamily: "'DM Sans', sans-serif" }}
      >
        {/* Modal — full screen on mobile, capped on desktop */}
        <div
          className="bg-white rounded-2xl shadow-2xl w-full max-w-5xl flex flex-col my-2 sm:my-0 sm:max-h-[90vh]"
          onClick={(e) => e.stopPropagation()}
        >
          {/* ── Top bar ── */}
          <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-[#f1f5f9] flex-shrink-0">
            <div className="flex items-center gap-2 sm:gap-3">
              <h2 className="text-[#0f172a] text-lg sm:text-xl font-bold tracking-tight">
                Find People
              </h2>
              {/* Hide Saved Search on very small screens */}
              <button className="hidden xs:flex items-center gap-1.5 border border-[#e2e8f0] rounded-lg px-2.5 py-1.5 text-xs sm:text-sm text-[#374151] hover:bg-[#f8fafc] transition-colors">
                <Icon d={icons.chevDown} size={13} className="text-[#94a3b8]" />
                Saved Search
              </button>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              {/* Credits — hidden on mobile */}
              <div className="hidden sm:flex items-center gap-1.5 bg-[#fff7ed] border border-[#fed7aa] rounded-lg px-3 py-1.5">
                <Icon d={icons.search} size={13} className="text-[#f97316]" />
                <span className="text-[#f97316] text-xs font-semibold">
                  8000/50000
                </span>
              </div>
              {/* Close */}
              <button
                onClick={onClose}
                className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-[#f1f5f9] transition-colors"
              >
                <Icon d={icons.x} size={15} className="text-[#64748b]" />
              </button>
            </div>
          </div>

          {/* ── Body: stacks vertically on mobile, side-by-side on md+ ── */}
          <div className="flex flex-col md:flex-row flex-1 md:overflow-hidden overflow-y-auto">
            {/* ── Filters panel ── */}
            {/* Mobile: full width row of chips/sections, Desktop: fixed left column */}
            <div className="w-full md:w-[300px] lg:w-[340px] flex-shrink-0 flex flex-col border-b md:border-b-0 md:border-r border-[#f1f5f9]">
              {/* Filter list — scrollable on desktop, natural height on mobile */}
              <div className="md:flex-1 md:overflow-y-auto px-4 sm:px-5 py-2">
                {filterSections.map((section) => (
                  <FilterSection key={section.id} section={section} />
                ))}
                <div className="h-4" />
              </div>

              {/* Bottom actions */}
              <div className="px-4 sm:px-5 py-4 border-t border-[#f1f5f9] flex items-center gap-3 flex-shrink-0">
                <button className="flex items-center gap-2 border border-[#e2e8f0] rounded-lg px-3 py-2.5 text-sm text-[#374151] font-medium hover:bg-[#f8fafc] transition-colors flex-1 justify-center">
                  <Icon d={icons.save} size={14} className="text-[#64748b]" />
                  Save Search
                </button>
                <button className="flex items-center gap-2 bg-[#0f172a] hover:bg-[#1e293b] text-white rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors flex-1 justify-center shadow-md">
                  <Icon d={icons.eye} size={14} className="text-white" />
                  Preview Result
                </button>
              </div>
            </div>

            {/* ── Results panel ── */}
            <div className="flex-1 flex flex-col md:overflow-hidden">
              {/* Result meta bar */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:justify-between px-4 sm:px-5 py-3 border-b border-[#f1f5f9] flex-shrink-0">
                <p className="text-[#64748b] text-sm">
                  Found <span className="font-semibold text-[#374151]">0</span>{" "}
                  companies. Click preview to view results
                </p>
                {/* Enterprise badge — wraps gracefully */}
                <div className="flex items-center gap-1.5 bg-[#fff7ed] border border-[#fed7aa] rounded-lg px-3 py-1.5 self-start sm:self-auto">
                  <Icon d={icons.lock} size={12} className="text-[#f97316]" />
                  <span className="text-[#64748b] text-xs">Unlock</span>
                  <span className="text-[#f97316] text-xs font-bold">
                    100,000 leads
                  </span>
                  <span className="text-[#64748b] text-xs hidden sm:inline">
                    with Enterprise Plan*
                  </span>
                </div>
              </div>

              {/* Table header — horizontally scrollable */}
              <div className="overflow-x-auto border-b border-[#f1f5f9] flex-shrink-0">
                <table className="w-full min-w-[600px]">
                  <thead>
                    <tr>
                      {tableColumns.map((col) => (
                        <th
                          key={col}
                          className="text-left px-4 py-3 text-[10px] font-bold text-[#94a3b8] tracking-wider whitespace-nowrap"
                        >
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                </table>
              </div>

              {/* Empty state */}
              <div className="flex-1 flex flex-col items-center justify-center text-center px-6 py-8 min-h-[200px]">
                <EmptyIllustration />
                <p className="text-[#94a3b8] text-sm leading-relaxed mt-4 max-w-xs">
                  Start your Company search, preview, and import companies for
                  enrichment by applying any filter in the left panel.
                  <br />
                  <span className="text-[#64748b] font-medium">OR</span>
                  <br />
                  Import companies from saved Search.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
