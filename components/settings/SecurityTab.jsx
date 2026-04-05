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
    <div className="animate-in fade-in zoom-in-95 duration-300 flex flex-col items-center w-full max-w-xs">
      
      <form onSubmit={handlePasswordChange} className="w-full space-y-4">
        <div className="space-y-1.5">
          <Label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Current Password</Label>
          <div className="relative">
            <KeyRound className="absolute left-3 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
            <Input 
              type="password" 
              required 
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="h-9 pl-9 text-xs bg-transparent transition-colors"
              placeholder="Enter current password"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <Label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">New Password</Label>
          <div className="relative">
            <Shield className="absolute left-3 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
            <Input 
              type="password" 
              required 
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="h-9 pl-9 text-xs bg-transparent transition-colors"
              placeholder="Enter new password"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <Label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Confirm Password</Label>
          <div className="relative">
            <Shield className="absolute left-3 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
            <Input 
              type="password" 
              required 
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="h-9 pl-9 text-xs bg-transparent transition-colors"
              placeholder="Confirm new password"
            />
          </div>
        </div>

        <Button type="submit" disabled={loading} className="w-full h-9 text-xs font-bold rounded-md mt-2 cursor-pointer shadow-sm">
          {loading ? <><Loader2 className="mr-2 h-3 w-3 animate-spin" /> Updating...</> : "Update Password"}
        </Button>
      </form>
    </div>
  );
}