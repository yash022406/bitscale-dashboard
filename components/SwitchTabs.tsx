import React from "react";

interface SwitchTabsProps {
  tabs: readonly string[];
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const SwitchTabs: React.FC<SwitchTabsProps> = ({
  tabs,
  activeTab,
  onTabChange,
}) => {
  return (
    <div className="flex items-center gap-1">
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => onTabChange(tab)}
          className={`px-3 pb-2.5 pt-1 text-sm font-medium transition-all relative capitalize ${
            activeTab === tab
              ? "text-[#0f172a]"
              : "text-[#94a3b8] hover:text-[#64748b]"
          }`}
        >
          {tab}
          {activeTab === tab && (
            <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#3b82f6] rounded-t-full" />
          )}
        </button>
      ))}
    </div>
  );
};

export default SwitchTabs;
