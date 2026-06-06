import { Icon } from "@/components/Icon";
import { icons } from "@/lib/icons";

export default function LatestCard() {
  return (
    <div className="bg-white rounded-xl border border-[#e8ecf0] p-4 flex-1 min-w-0">
      <div className="flex items-center justify-between mb-3">
        <span
          className="text-[#3b82f6] text-sm font-semibold"
          style={{ fontFamily: "'DM Sans', sans-serif" }}
        >
          Latest from Bitscale
        </span>
        <div className="flex items-center gap-1.5">
          <span className="w-5 h-1.5 rounded-full bg-[#3b82f6]" />
          <span className="w-1.5 h-1.5 rounded-full bg-[#cbd5e1]" />
          <span className="w-1.5 h-1.5 rounded-full bg-[#cbd5e1]" />
          <span className="w-1.5 h-1.5 rounded-full bg-[#cbd5e1]" />
        </div>
      </div>

      <div className="flex gap-3">
        {/* Thumbnail */}
        <div className="w-28 h-20 rounded-lg bg-[#1e293b] flex-shrink-0 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-[#1e3a5f] to-[#0f1f35]" />
          {/* fake dashboard lines */}
          <div className="absolute inset-2 space-y-1">
            <div className="h-1.5 bg-[#334155] rounded w-3/4" />
            <div className="h-1.5 bg-[#334155] rounded w-1/2" />
            <div className="h-8 bg-[#1e3a5f] rounded mt-1 border border-[#2d4a6a]" />
          </div>
          {/* Play button */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-8 h-8 rounded-full bg-white/90 flex items-center justify-center shadow-md">
              <Icon
                d={icons.play}
                size={12}
                className="text-[#1e293b] ml-0.5"
                fill="#1e293b"
              />
            </div>
          </div>
        </div>

        {/* Text */}
        <div className="flex-1 min-w-0">
          <p className="text-[#0f172a] text-sm font-semibold leading-snug mb-1.5">
            How to Integrate 2 Way HubSpot
          </p>
          <p className="text-[#64748b] text-xs leading-relaxed line-clamp-3">
            Prerequisites for this Integration is that you should have a HubSpot
            account and Copy the API key. We simple aad our API key through the
            integrations pa...
          </p>
          <p className="text-[#94a3b8] text-[11px] mt-2">Posted today</p>
        </div>
      </div>
    </div>
  );
}
