"use client";
import { useEffect, useState } from "react";

// 100% updated palette: Orange and Teal replaced Blue and Red(Rose)!
const colors = [
  { name: "Teal", value: "0.627 0.135 192.312" },   // Beautiful modern Teal
  { name: "Orange", value: "0.646 0.222 41.116" },  // Vibrant vibrant Orange
  { name: "Purple", value: "0.584 0.233 301.442" }, // Sleek Purple
  { name: "Emerald", value: "0.622 0.165 150.364" },// Fresh Emerald Green
];

export function ColorSwitcher() {
  const [mounted, setMounted] = useState(false);
  const [activeColor, setActiveColor] = useState(colors[0].value);

  // Load saved color on page refresh
  useEffect(() => {
    setMounted(true);
    const savedColor = localStorage.getItem("theme-color");
    if (savedColor) {
      setActiveColor(savedColor);
      document.documentElement.style.setProperty("--primary", `oklch(${savedColor})`);
      document.documentElement.style.setProperty("--ring", `oklch(${savedColor})`);
    }
  }, []);

  const changeColor = (colorValue) => {
    setActiveColor(colorValue);
    document.documentElement.style.setProperty("--primary", `oklch(${colorValue})`);
    document.documentElement.style.setProperty("--ring", `oklch(${colorValue})`);
    // Save to local storage so it remembers after refresh!
    localStorage.setItem("theme-color", colorValue);
  };

  // Prevents hydration mismatch on refresh
  if (!mounted) return null; 

  return (
    <div className="flex gap-2 items-center">
      {colors.map((c) => (
        <button
          key={c.name}
          onClick={() => changeColor(c.value)}
          className={`w-6 h-6 rounded-full border-2 shadow-sm transition-all duration-200 cursor-pointer ${
            activeColor === c.value ? "scale-125 border-foreground" : "border-transparent hover:scale-110"
          }`}
          style={{ backgroundColor: `oklch(${c.value})` }}
          title={c.name}
        />
      ))}
    </div>
  );
}