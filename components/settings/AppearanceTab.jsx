"use client";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { useStore } from "@/store/useStore";
import { Moon, Sun, Check } from "lucide-react";
import { colors } from "@/components/theme/ColorSwitcher";

export function AppearanceTab() {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();
  const { themeColor, setThemeColor } = useStore();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const isDark = theme === "dark";

  return (
    <div className="animate-in fade-in zoom-in-95 duration-300 flex flex-col items-center w-full max-w-md space-y-12">
      
      <div className="w-full">
        <h4 className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground mb-4 text-center">Theme Mode</h4>
        <div className="flex items-center justify-center gap-4">
          <button 
            onClick={() => setTheme("light")}
            className={`flex items-center gap-2.5 px-5 py-2.5 rounded-lg border transition-all duration-300 cursor-pointer ${
              !isDark 
                ? 'border-primary bg-primary/5 text-primary shadow-sm' 
                : 'border-border/50 text-muted-foreground hover:border-foreground/30 hover:text-foreground bg-transparent'
            }`}
          >
            <Sun className="h-5 w-5" />
            <span className="text-sm font-bold">Light</span>
          </button>
          
          <button 
            onClick={() => setTheme("dark")}
            className={`flex items-center gap-2.5 px-5 py-2.5 rounded-lg border transition-all duration-300 cursor-pointer ${
              isDark 
                ? 'border-primary bg-primary/5 text-primary shadow-sm' 
                : 'border-border/50 text-muted-foreground hover:border-foreground/30 hover:text-foreground bg-transparent'
            }`}
          >
            <Moon className="h-5 w-5" />
            <span className="text-sm font-bold">Dark</span>
          </button>
        </div>
      </div>

      <div className="w-full">
        <h4 className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground mb-5 text-center">Accent Color</h4>
        <div className="flex flex-wrap justify-center gap-5">
          {colors.map((c) => (
            <button
              key={c.name}
              onClick={() => setThemeColor(c.value)}
              className="flex flex-col items-center gap-2 group cursor-pointer"
            >
              <div 
                className={`w-9 h-9 rounded-full shadow-sm flex items-center justify-center transition-transform duration-300 ${
                  themeColor === c.value ? 'scale-110 ring-2 ring-offset-2 ring-offset-background ring-primary' : 'hover:scale-110'
                }`}
                style={{ backgroundColor: c.hex }}
              >
                {themeColor === c.value && <Check className="h-4 w-4 text-white" />}
              </div>
              <span className={`text-[11px] font-bold transition-colors ${
                themeColor === c.value ? 'text-primary' : 'text-muted-foreground group-hover:text-foreground'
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