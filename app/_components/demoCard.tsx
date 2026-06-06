import { Icon } from "@/components/Icon";
import { checklist } from "@/lib/constants";
import { icons } from "@/lib/icons";

export default function DemoCard() {
    return (
      <div className="bg-white rounded-xl border border-[#e8ecf0] p-4 flex-1 min-w-0">
        <div className="flex items-start gap-3 mb-3">
          <div className="w-9 h-9 rounded-lg bg-[#f1f5f9] border border-[#e2e8f0] flex items-center justify-center flex-shrink-0">
            <Icon d={icons.clipboard} size={16} className="text-[#64748b]" />
          </div>
          <div>
            <p className="text-[#0f172a] text-sm font-semibold leading-tight">Complete product demo</p>
            <p className="text-[#64748b] text-xs mt-0.5">92% of users nailed BitScale after this walkthrough</p>
          </div>
        </div>
   
        {/* Progress bar */}
        <div className="mb-3">
          <div className="flex items-center justify-between mb-1">
            <div className="flex-1 h-1.5 bg-[#e2e8f0] rounded-full overflow-hidden">
              <div className="h-full w-[75%] bg-gradient-to-r from-[#22c55e] to-[#16a34a] rounded-full" />
            </div>
            <span className="text-[#64748b] text-xs ml-2 font-medium">75%</span>
          </div>
        </div>
   
        {/* Checklist */}
        <div className="grid grid-cols-2 gap-x-4 gap-y-2">
          {checklist.map((item) => (
            <div key={item.label} className="flex items-center gap-2">
              <div className={`w-4 h-4 rounded-full flex-shrink-0 flex items-center justify-center ${
                item.done ? "bg-[#3b82f6]" : "border-2 border-[#cbd5e1]"
              }`}>
                {item.done && <Icon d={icons.check} size={9} className="text-white" />}
              </div>
              <span className={`text-xs ${item.done ? "text-[#374151]" : "text-[#94a3b8]"}`}>
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }