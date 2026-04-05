"use client";
import { useStore } from "@/store/useStore";
import { Mail, ShieldCheck } from "lucide-react";

export function ProfileTab() {
  const { admin } = useStore();

  return (
    <div className="animate-in fade-in zoom-in-95 duration-300 flex flex-col items-center w-full max-w-sm">
      
      <div className="h-20 w-20 rounded-full bg-primary/10 text-primary flex items-center justify-center font-black text-3xl mb-5 shadow-sm border border-primary/20">
        {admin?.email?.charAt(0).toUpperCase() || "A"}
      </div>
      
      <div className="text-center space-y-2 w-full">
        <div className="flex items-center justify-center gap-2 text-primary bg-primary/5 border border-primary/10 px-4 py-1.5 rounded-full w-fit mx-auto mb-3">
          <ShieldCheck className="h-4 w-4" />
          <span className="text-[11px] font-extrabold uppercase tracking-wider">Super Admin</span>
        </div>
        
        <div className="flex items-center justify-center gap-2.5 text-foreground font-semibold text-base">
          <Mail className="h-5 w-5 text-muted-foreground" />
          {admin?.email || "Loading..."}
        </div>
      </div>

    </div>
  );
}