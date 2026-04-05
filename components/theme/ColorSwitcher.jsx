"use client";
import { useEffect, useState } from "react";
import { useStore } from "@/store/useStore";

export const colors = [
  { name: "Teal", value: "0.627 0.135 192.312", hex: "#14b8a6" },
  { name: "Orange", value: "0.646 0.222 41.116", hex: "#f97316" },
  { name: "Purple", value: "0.584 0.233 301.442", hex: "#a855f7" },
  { name: "Emerald", value: "0.622 0.165 150.364", hex: "#10b981" },
];

export function ColorSwitcher() {
  const [mounted, setMounted] = useState(false);
  const { themeColor, setThemeColor, initTheme } = useStore();

  useEffect(() => {
    setMounted(true);
    initTheme();
  }, [initTheme]);

  if (!mounted) return null; 

  return (
    <div className="flex gap-2 items-center">
      {colors.map((c) => (
        <button
          key={c.name}
          onClick={() => setThemeColor(c.value)}
          className={`w-6 h-6 rounded-full border-2 shadow-sm transition-all duration-200 cursor-pointer ${
            themeColor === c.value ? "scale-125 border-foreground" : "border-transparent hover:scale-110"
          }`}
          style={{ backgroundColor: c.hex }}
          title={c.name}
        />
      ))}
    </div>
  );
}