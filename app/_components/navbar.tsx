import { icons } from "@/lib/icons";
import { Icon } from "@/components/Icon";

interface NavbarProps {
  onMenuClick: () => void;
}

export default function Navbar({ onMenuClick }: NavbarProps) {
  return (
    <header className="h-14 flex-shrink-0 bg-[#f8fafc] border-b border-[#e2e8f0] flex items-center px-4 gap-3">
      {/* Hamburger — mobile only */}
      <button
        onClick={onMenuClick}
        className="md:hidden w-8 h-8 flex items-center justify-center rounded-lg hover:bg-[#e2e8f0] transition-colors flex-shrink-0"
      >
        <Icon d={icons.menu} size={18} className="text-[#475569]" />
      </button>

      {/* Left: breadcrumb */}
      <div className="flex items-center gap-1.5 mr-auto">
        <span className="text-[#3b82f6] text-sm font-medium">Dashboard</span>
      </div>

      {/* Right: actions */}
      <div className="flex items-center gap-2">
        {/* Credits + Booster — hidden on mobile, visible md+ */}
        <div className="hidden md:flex items-center gap-1.5 bg-[#EDF3EC] rounded-lg mr-6 px-3 py-1.5">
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

        {/* Avatar — always visible */}
        <button className="w-8 h-8 rounded-full bg-gradient-to-br from-[#f97316] to-[#ec4899] flex items-center justify-center ring-2 ring-[#1e2535] hover:ring-[#3b82f6] transition-all flex-shrink-0">
          <span className="text-white text-xs font-bold">T</span>
        </button>
      </div>
    </header>
  );
}
