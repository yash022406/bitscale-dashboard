"use client";
import Avatar from "@/components/Avatar";
import { Icon } from "@/components/Icon";
import { grids } from "@/lib/constants";
import { icons } from "@/lib/icons";
import { useState } from "react";

export default function GridRow({
  grid,
  isLast,
}: {
  grid: (typeof grids)[0];
  isLast: boolean;
}) {
  const [starred, setStarred] = useState(grid.starred);
  const [hovered, setHovered] = useState(false);

  return (
    <tr
      className={`group transition-colors ${hovered ? "bg-[#f8fafc]" : ""} ${
        !isLast ? "border-b border-[#f1f5f9]" : ""
      }`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Expand / collapse */}
      <td className="w-8 pl-3 py-2.5">
        {grid.expanded ? (
          <Icon d={icons.chevDown} size={13} className="text-[#94a3b8]" />
        ) : (
          <span className="w-3 block" />
        )}
      </td>

      {/* Star */}
      <td className="w-7 py-2.5">
        <button
          onClick={() => setStarred(!starred)}
          className="flex items-center justify-center"
        >
          <Icon
            d={icons.starFilled}
            size={13}
            fill={starred ? "#f59e0b" : "none"}
            className={
              starred
                ? "text-[#f59e0b]"
                : "text-[#d1d5db] group-hover:text-[#94a3b8]"
            }
          />
        </button>
      </td>

      {/* Grid icon */}
      <td className="w-8 py-2.5">
        <div
          className="w-6 h-6 rounded-md flex items-center justify-center text-[10px] font-bold flex-shrink-0"
          style={{ background: grid.iconBg, color: grid.iconColor }}
        >
          {grid.icon}
        </div>
      </td>

      {/* Name */}
      <td className="py-2.5 pr-4">
        <span className="text-[#1e293b] text-sm font-medium hover:text-[#3b82f6] cursor-pointer transition-colors">
          {grid.name}
        </span>
      </td>

      {/* Edited by */}
      <td className="py-2.5 w-44">
        <div className="flex items-center gap-2">
          <Avatar initials={grid.avatar} bg={grid.avatarBg} size={22} />
          <span className="text-[#64748b] text-xs">{grid.editor}</span>
        </div>
      </td>

      {/* Last edited */}
      <td className="py-2.5 w-32">
        <span className="text-[#94a3b8] text-xs">{grid.date}</span>
      </td>

      {/* Actions */}
      <td className="py-2.5 w-14 pr-4">
        <button className="flex items-center gap-0.5">
          <span className="w-1 h-1 rounded-full bg-[#94a3b8]" />
          <span className="w-1 h-1 rounded-full bg-[#94a3b8]" />
          <span className="w-1 h-1 rounded-full bg-[#94a3b8]" />
        </button>
      </td>
    </tr>
  );
}
