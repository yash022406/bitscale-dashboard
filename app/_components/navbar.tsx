import { icons } from "@/lib/icons";
import { Icon } from "@/components/Icon";
export default function Navbar() {
  return (
    <header className="h-14 flex-shrink-0 bg-[#f8fafc] border-b border-[#e2e8f0] flex items-center px-5 gap-4">
      {/* Left: page breadcrumb */}
      <div className="flex items-center gap-1.5 mr-auto">
        <span
          className="text-[#3b82f6] text-sm font-medium"
          style={{ fontFamily: "'DM Sans', sans-serif" }}
        >
        Dashboard
        </span>
      </div>

      {/* Center: search */}
      {/* <div className="hidden md:flex items-center gap-2 bg-[#e2e8f0] border border-[#cbd5e1] rounded-lg px-3 py-1.5 w-56 group focus-within:border-[#2563eb] transition-colors">
        <Icon
          d={icons.search}
          size={13}
          className="text-[#64748b] group-focus-within:text-[#3b82f6] transition-colors flex-shrink-0"
        />
        <input
          type="text"
          placeholder="Search..."
          className="bg-transparent text-[#94a3b8] text-xs placeholder-[#334155] outline-none w-full"
        />
      </div> */}

      {/* Right: actions */}
      <div className="flex items-center gap-2">
        {/* Credits badge */}
        <div className="hidden sm:flex items-center gap-1.5 bg-[#EDF3EC] rounded-lg mr-6 px-3 py-1.5">
          <div className="w-4 h-4 rounded-full bg-gradient-to-br from-[#3b82f6] to-[#6366f1] flex items-center justify-center">
            <span className="text-[8px] text-white font-bold">✦</span>
          </div>
          <span className="text-[#438361] text-xs font-medium">450000</span>
          <span className="text-[#438361] text-xs">/</span>
          <span className="text-[#438361] text-xs">5500000</span>
          <button className="ml-3 bg-[#438361] text-white text-xs font-medium px-3 py-1 rounded">
            Booster Plan
          </button>
        </div>

        {/* Avatar */}
        <button className="w-8 h-8 rounded-full bg-gradient-to-br from-[#f97316] to-[#ec4899] flex items-center justify-center ring-2 ring-[#1e2535] hover:ring-[#3b82f6] transition-all flex-shrink-0">
          <span className="text-white text-xs font-bold">T</span>
        </button>
      </div>
    </header>
  );
}
