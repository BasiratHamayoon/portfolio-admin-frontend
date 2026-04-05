"use client";
import { useState } from "react";
import { BaseModal } from "./BaseModal";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useStore } from "@/store/useStore";
import { toast } from "sonner";
import { Briefcase, Building2, Calendar, Code2 } from "lucide-react";

export function ExperienceModal({ isOpen, onClose }) {
  const { addExperience } = useStore();
  const [role, setRole] = useState("");
  const [company, setCompany] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [description, setDescription] = useState("");
  const [technologies, setTechnologies] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await addExperience({ 
        role, 
        company, 
        startDate, 
        endDate: endDate || "Present", 
        description, 
        technologies 
      });
      toast.success("Experience added successfully!");
      setRole(""); setCompany(""); setStartDate(""); setEndDate(""); setDescription(""); setTechnologies("");
      onClose();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to add experience");
    } finally {
      setLoading(false);
    }
  };

  return (
    <BaseModal isOpen={isOpen} onClose={onClose} title="Add Experience">
      <form onSubmit={handleSubmit} className="space-y-4 mt-2" autoComplete="off">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Role</Label>
            <div className="relative">
              <Briefcase className="absolute left-3 top-2.5 h-4 w-4 text-primary/50" />
              <Input required value={role} onChange={(e) => setRole(e.target.value)} className="h-9 pl-9 text-xs border-primary/20" placeholder="e.g. Frontend Developer" />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Company</Label>
            <div className="relative">
              <Building2 className="absolute left-3 top-2.5 h-4 w-4 text-primary/50" />
              <Input required value={company} onChange={(e) => setCompany(e.target.value)} className="h-9 pl-9 text-xs border-primary/20" placeholder="e.g. Tech Corp" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Start Date</Label>
            <div className="relative">
              <Calendar className="absolute left-3 top-2.5 h-4 w-4 text-primary/50" />
              <Input required value={startDate} onChange={(e) => setStartDate(e.target.value)} className="h-9 pl-9 text-xs border-primary/20" placeholder="e.g. Jan 2022" />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">End Date</Label>
            <div className="relative">
              <Calendar className="absolute left-3 top-2.5 h-4 w-4 text-primary/50" />
              <Input value={endDate} onChange={(e) => setEndDate(e.target.value)} className="h-9 pl-9 text-xs border-primary/20" placeholder="Leave empty for Present" />
            </div>
          </div>
        </div>

        <div className="space-y-1.5">
          <Label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Technologies</Label>
          <div className="relative">
            <Code2 className="absolute left-3 top-2.5 h-4 w-4 text-primary/50" />
            <Input value={technologies} onChange={(e) => setTechnologies(e.target.value)} className="h-9 pl-9 text-xs border-primary/20" placeholder="React, Node.js, MongoDB (comma separated)" />
          </div>
        </div>

        <div className="space-y-1.5">
          <Label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Description</Label>
          <Textarea required value={description} onChange={(e) => setDescription(e.target.value)} className="min-h-[80px] text-xs border-primary/20 resize-none" placeholder="Describe your responsibilities and achievements..." />
        </div>

        <Button type="submit" className="w-full h-9 text-xs font-bold mt-2 cursor-pointer" disabled={loading}>
          {loading ? "Saving..." : "Save Experience"}
        </Button>
      </form>
    </BaseModal>
  );
}