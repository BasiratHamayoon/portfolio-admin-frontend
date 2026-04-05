"use client";
import { useEffect, useState } from "react";
import { Moon, Sun, Check } from "lucide-react";

const colors = [
  { name: "Teal", value: "0.627 0.135 192.312", hex: "#14b8a6" },
  { name: "Orange", value: "0.646 0.222 41.116", hex: "#f97316" },
  { name: "Purple", value: "0.584 0.233 301.442", hex: "#a855f7" },
  { name: "Emerald", value: "0.622 0.165 150.364", hex: "#10b981" },
];

export function AppearanceTab() {
  const [mounted, setMounted] = useState(false);
  const [activeColor, setActiveColor] = useState(colors[0].value);
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    setMounted(true);
    const savedColor = localStorage.getItem("theme-color");
    if (savedColor) setActiveColor(savedColor);

    const savedTheme = localStorage.getItem("theme-mode");
    if (savedTheme === "light") {
      setIsDark(false);
      document.documentElement.classList.remove("dark");
    } else {
      setIsDark(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  const changeColor = (colorValue) => {
    setActiveColor(colorValue);
    document.documentElement.style.setProperty("--primary", `oklch(${colorValue})`);
    document.documentElement.style.setProperty("--ring", `oklch(${colorValue})`);
    localStorage.setItem("theme-color", colorValue);
  };

  const toggleTheme = (dark) => {
    setIsDark(dark);
    if (dark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme-mode", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme-mode", "light");
    }
  };

  if (!mounted) return null;

  return (
    <div className="animate-in fade-in zoom-in-95 duration-300 flex flex-col items-center w-full max-w-sm space-y-10">
      
      {/* Sleek Theme Toggle */}
      <div className="w-full">
        <h4 className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-3 text-center">Theme Mode</h4>
        <div className="flex items-center justify-center gap-3">
          <button 
            onClick={() => toggleTheme(false)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-all duration-300 cursor-pointer ${
              !isDark 
                ? 'border-primary bg-primary/5 text-primary shadow-sm' 
                : 'border-border/50 text-muted-foreground hover:border-foreground/30 hover:text-foreground bg-transparent'
            }`}
          >
            <Sun className="h-4 w-4" />
            <span className="text-xs font-bold">Light</span>
          </button>
          
          <button 
            onClick={() => toggleTheme(true)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-all duration-300 cursor-pointer ${
              isDark 
                ? 'border-primary bg-primary/5 text-primary shadow-sm' 
                : 'border-border/50 text-muted-foreground hover:border-foreground/30 hover:text-foreground bg-transparent'
            }`}
          >
            <Moon className="h-4 w-4" />
            <span className="text-xs font-bold">Dark</span>
          </button>
        </div>
      </div>

      {/* Sleek Color Picker */}
      <div className="w-full">
        <h4 className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-4 text-center">Accent Color</h4>
        <div className="flex flex-wrap justify-center gap-4">
          {colors.map((c) => (
            <button
              key={c.name}
              onClick={() => changeColor(c.value)}
              className="flex flex-col items-center gap-1.5 group cursor-pointer"
            >
              <div 
                className={`w-7 h-7 rounded-full shadow-sm flex items-center justify-center transition-transform duration-300 ${
                  activeColor === c.value ? 'scale-110 ring-2 ring-offset-2 ring-offset-background ring-primary' : 'hover:scale-110'
                }`}
                style={{ backgroundColor: c.hex }}
              >
                {activeColor === c.value && <Check className="h-3.5 w-3.5 text-white" />}
              </div>
              <span className={`text-[10px] font-bold transition-colors ${
                activeColor === c.value ? 'text-primary' : 'text-muted-foreground group-hover:text-foreground'
              }`}>
                {c.name}
              </span>
            </button>
          ))}
        </div>
      </div>

    </div>
  );
}