"use client";
import { useState } from "react";
import { useStore } from "@/store/useStore";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Shield, Loader2, KeyRound } from "lucide-react";
import { toast } from "sonner";

export function SecurityTab() {
  const { updatePassword } = useStore();
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      return toast.error("New passwords do not match!");
    }
    if (newPassword.length < 6) {
      return toast.error("Password must be at least 6 characters.");
    }
    
    setLoading(true);
    try {
      await updatePassword({ currentPassword, newPassword });
      toast.success("Password updated successfully!");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-in fade-in zoom-in-95 duration-300 flex flex-col items-center w-full max-w-sm">
      
      <form onSubmit={handlePasswordChange} className="w-full space-y-5">
        <div className="space-y-2">
          <Label className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider pl-1">Current Password</Label>
          <div className="relative">
            <KeyRound className="absolute left-3.5 top-3 h-4 w-4 text-muted-foreground" />
            <Input 
              type="password" 
              required 
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="h-10 pl-10 text-sm bg-transparent transition-colors"
              placeholder="Enter current password"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider pl-1">New Password</Label>
          <div className="relative">
            <Shield className="absolute left-3.5 top-3 h-4 w-4 text-muted-foreground" />
            <Input 
              type="password" 
              required 
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="h-10 pl-10 text-sm bg-transparent transition-colors"
              placeholder="Enter new password"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider pl-1">Confirm Password</Label>
          <div className="relative">
            <Shield className="absolute left-3.5 top-3 h-4 w-4 text-muted-foreground" />
            <Input 
              type="password" 
              required 
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="h-10 pl-10 text-sm bg-transparent transition-colors"
              placeholder="Confirm new password"
            />
          </div>
        </div>

        <Button type="submit" disabled={loading} className="w-full h-10 text-sm font-bold rounded-md mt-3 cursor-pointer shadow-sm">
          {loading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Updating...</> : "Update Password"}
        </Button>
      </form>
    </div>
  );
}