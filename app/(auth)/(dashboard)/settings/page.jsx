"use client";
import { useEffect, useState } from "react";
import { useStore } from "@/store/useStore";
import { ConfirmationModal } from "@/components/modals/ConfirmationModal";
import { ProfileTab } from "@/components/settings/ProfileTab";
import { SecurityTab } from "@/components/settings/SecurityTab";
import { AppearanceTab } from "@/components/settings/AppearanceTab";
import { User, Shield, Palette, LogOut, Settings } from "lucide-react";

export default function SettingsPage() {
  const { fetchAdmin, logout } = useStore();
  const [activeTab, setActiveTab] = useState("profile");
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);

  useEffect(() => {
    fetchAdmin();
  }, [fetchAdmin]);

  const tabs = [
    { id: "profile", label: "Profile", icon: User },
    { id: "security", label: "Security", icon: Shield },
    { id: "appearance", label: "Appearance", icon: Palette },
  ];

  return (
    <div className="animate-in fade-in duration-500 w-full max-w-2xl mx-auto flex flex-col items-center pt-4">
      
      {/* Minimalist Header */}
      <div className="mb-6 text-center">
        <h1 className="text-2xl font-extrabold tracking-tight text-foreground flex items-center justify-center gap-2">
          <Settings className="h-5 w-5 text-primary" /> Settings
        </h1>
        <p className="text-xs text-muted-foreground mt-1.5">
          Manage your account preferences and dashboard appearance.
        </p>
      </div>

      {/* Sleek Segmented Tab Bar */}
      <div className="flex items-center gap-1 bg-muted/30 p-1 rounded-full border border-border/50 mb-10 w-fit shadow-sm">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-1.5 px-5 py-1.5 rounded-full text-xs font-bold transition-all duration-300 ${
                isActive 
                  ? "bg-background text-foreground shadow-sm border border-border/50" 
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/50 border border-transparent"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {tab.label}
            </button>
          );
        })}
        
        <div className="w-px h-4 bg-border mx-1" />
        
        <button
          onClick={() => setIsLogoutModalOpen(true)}
          className="flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold text-destructive hover:bg-destructive/10 transition-all duration-300 border border-transparent"
        >
          <LogOut className="h-3.5 w-3.5" />
          Sign Out
        </button>
      </div>

      {/* Render Active Tab Content without bulky wrappers */}
      <div className="w-full flex justify-center">
        {activeTab === "profile" && <ProfileTab />}
        {activeTab === "security" && <SecurityTab />}
        {activeTab === "appearance" && <AppearanceTab />}
      </div>

      <ConfirmationModal 
        isOpen={isLogoutModalOpen} 
        onClose={() => setIsLogoutModalOpen(false)} 
        onConfirm={logout} 
        title="Sign Out"
        message="Are you sure you want to sign out of the dashboard? You will need to enter your credentials to access it again."
      />
    </div>
  );
}