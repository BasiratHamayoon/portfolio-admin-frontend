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
    <div className="animate-in fade-in duration-500 w-full max-w-2xl mx-auto flex flex-col items-center pt-6">
      
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-extrabold tracking-tight text-foreground flex items-center justify-center gap-2.5">
          <Settings className="h-6 w-6 text-primary" /> Settings
        </h1>
        <p className="text-sm text-muted-foreground mt-2">
          Manage your account preferences and dashboard appearance.
        </p>
      </div>

      <div className="flex items-center gap-1.5 bg-muted/30 p-1.5 rounded-full border border-border/50 mb-12 w-fit shadow-sm">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-6 py-2 rounded-full text-sm font-bold transition-all duration-300 ${
                isActive 
                  ? "bg-background text-foreground shadow-sm border border-border/50" 
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/50 border border-transparent"
              }`}
            >
              <Icon className="h-4 w-4" />
              {tab.label}
            </button>
          );
        })}
        
        <div className="w-px h-5 bg-border mx-2" />
        
        <button
          onClick={() => setIsLogoutModalOpen(true)}
          className="flex items-center gap-2 px-5 py-2 rounded-full text-sm font-bold text-destructive hover:bg-destructive/10 transition-all duration-300 border border-transparent"
        >
          <LogOut className="h-4 w-4" />
          Sign Out
        </button>
      </div>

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