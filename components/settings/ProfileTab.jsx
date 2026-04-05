"use client";
import { useStore } from "@/store/useStore";
import { Mail, ShieldCheck } from "lucide-react";

export function ProfileTab() {
  const { admin } = useStore();

  return (
    <div className="animate-in fade-in zoom-in-95 duration-300 flex flex-col items-center w-full max-w-sm">
      
      {/* Compact Avatar */}
      <div className="h-16 w-16 rounded-full bg-primary/10 text-primary flex items-center justify-center font-black text-2xl mb-4 shadow-sm border border-primary/20">
        {admin?.email?.charAt(0).toUpperCase() || "A"}
      </div>
      
      {/* Minimal Info */}
      <div className="text-center space-y-1.5 w-full">
        <div className="flex items-center justify-center gap-1.5 text-primary bg-primary/5 border border-primary/10 px-3 py-1 rounded-full w-fit mx-auto mb-2">
          <ShieldCheck className="h-3.5 w-3.5" />
          <span className="text-[10px] font-extrabold uppercase tracking-wider">Super Admin</span>
        </div>
        
        <div className="flex items-center justify-center gap-2 text-foreground font-semibold text-sm">
          <Mail className="h-4 w-4 text-muted-foreground" />
          {admin?.email || "Loading..."}
        </div>
      </div>

    </div>
  );
}