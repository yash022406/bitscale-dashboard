import { icons } from "@/lib/icons";
import WorkspaceSelector from "./workspaceSelector";
import SidebarItem from "../../../components/sidebarItem";
import { primaryNav, secondaryNav } from "@/lib/constants";
import { Icon } from "@/components/Icon";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  return (
    <aside
      className={`
        fixed inset-y-0 left-0 z-40 w-[235px] flex-shrink-0 h-screen
        bg-[#f8fafc] border-r border-[#e2e8f0] flex flex-col overflow-hidden
        transition-transform duration-300 ease-in-out
        ${isOpen ? "translate-x-0" : "-translate-x-full"}
        md:static md:translate-x-0
      `}
    >
      {/* Logo */}
      <div className="px-4 pt-5 pb-4 border-b border-[#e2e8f0]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-[#2563eb] rounded-md flex items-center justify-center">
              <Icon
                d={icons.zap}
                size={14}
                className="text-white fill-white stroke-none"
              />
            </div>
            <span className="text-[#1e293b] font-bold text-[15px] tracking-tight">
              Bitscale
            </span>
          </div>
          {/* Close button — mobile only */}
          <button
            onClick={onClose}
            className="md:hidden w-7 h-7 flex items-center justify-center rounded-lg hover:bg-[#e2e8f0] transition-colors"
          >
            <Icon d={icons.x} size={15} className="text-[#64748b]" />
          </button>
        </div>
      </div>

      {/* Workspace */}
      <div className="px-2 pt-3 pb-2">
        <WorkspaceSelector />
      </div>

      <p className="px-3 mb-1.5 text-[10px] font-semibold uppercase tracking-widest text-[#475569]">
        Home
      </p>

      {/* Primary nav */}
      <nav className="flex-1 px-2 py-1 overflow-hidden">
        <ul className="space-y-0.5">
          {primaryNav.map((item) => (
            <SidebarItem key={item.label} item={item} />
          ))}
        </ul>

        <div className="mt-4 pt-4 border-t border-[#e2e8f0]">
          <p className="px-3 mb-1.5 text-[10px] font-semibold uppercase tracking-widest text-[#475569]">
            Other
          </p>
          <ul className="space-y-0.5">
            {secondaryNav.map((item) => (
              <SidebarItem key={item.label} item={item} />
            ))}
          </ul>
        </div>
      </nav>

      {/* Bottom branding */}
      <div className="px-3 py-4 border-t border-[#e2e8f0]">
        <div className="flex items-center gap-2.5">
          <div className="w-6 h-6 bg-[#2563eb] rounded flex items-center justify-center flex-shrink-0">
            <Icon
              d={icons.zap}
              size={11}
              className="text-white fill-white stroke-none"
            />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-bold text-[#1e293b] truncate">
              Bitscale
            </p>
            <p className="text-[10px] text-[#64748b] truncate">
              Get Support at Bitscale
            </p>
          </div>
          <Icon
            d={icons.chevronDown}
            size={12}
            className="text-[#64748b] ml-auto flex-shrink-0"
          />
        </div>
      </div>
    </aside>
  );
}
