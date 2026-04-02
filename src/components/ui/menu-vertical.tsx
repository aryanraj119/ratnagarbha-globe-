"use client";

import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

type MenuItem = {
  label: string;
  href: string;
  color?: string;
};

interface MenuVerticalProps {
  menuItems: MenuItem[];
  color?: string;
  skew?: number;
  activeItem?: string;
  onItemClick?: (label: string) => void;
}

export const MenuVertical = ({
  menuItems = [],
  color = "#fff",
  skew = 0,
  activeItem,
  onItemClick,
}: MenuVerticalProps) => {
  return (
    <div className="flex w-fit flex-col gap-0.5 px-3">
      {menuItems.map((item, index) => {
        const isActive = activeItem === item.label;
        const itemColor = item.color || color;
        return (
          <motion.div
            key={`${item.href}-${index}`}
            className="group/nav flex items-center gap-2 cursor-pointer select-none"
            style={{ color: isActive ? itemColor : "#444" }}
            whileHover={{ color: itemColor }}
            onClick={() => onItemClick?.(item.label)}
          >
            <motion.div
              animate={{
                x: isActive ? 0 : "-100%",
                opacity: isActive ? 1 : 0,
                color: itemColor,
              }}
              whileHover={{ x: 0, opacity: 1, color: itemColor }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="z-0"
            >
              <ArrowRight strokeWidth={3} className="size-3.5" />
            </motion.div>

            <motion.span
              animate={{
                x: isActive ? 0 : -16,
                color: isActive ? itemColor : "inherit",
                skewX: isActive ? skew : 0,
              }}
              whileHover={{ x: 0, color: itemColor, skewX: skew }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="font-semibold text-[12px] no-underline"
            >
              {item.label}
            </motion.span>
          </motion.div>
        );
      })}
    </div>
  );
};
