"use client";
import { useState } from "react";
import { BaseModal } from "./BaseModal";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useStore } from "@/store/useStore";
import { toast } from "sonner";
import { Code2 } from "lucide-react";

export function SkillModal({ isOpen, onClose }) {
  const { addSkill } = useStore();
  const [category, setCategory] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await addSkill({ category, name });
      toast.success(`${name} added successfully!`);
      
      // Reset form and close
      setCategory("");
      setName("");
      onClose();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to add skill");
    } finally {
      setLoading(false);
    }
  };

  return (
    <BaseModal isOpen={isOpen} onClose={onClose} title="Add New Skill">
    <form onSubmit={handleSubmit} className="space-y-5 mt-2" autoComplete="off">
        <div className="space-y-2">
          <Label className="text-muted-foreground uppercase text-xs font-bold tracking-wider">
            Category
          </Label>
          <Input 
            name="skillCategory"     // <-- Added name
            autoComplete="off"       // <-- THE FIX
            placeholder="e.g., Frontend, Backend, Tools" 
            required 
            value={category} 
            onChange={(e) => setCategory(e.target.value)} 
            className="h-11 border-primary/20 focus-visible:ring-primary"
          />
        </div>
        
        <div className="space-y-2">
          <Label className="text-muted-foreground uppercase text-xs font-bold tracking-wider">
            Skill Name
          </Label>
          <div className="relative">
            <Code2 className="absolute left-3 top-3 h-5 w-5 text-primary/50" />
            <Input 
              name="skillName"         // <-- Added name
              autoComplete="off"       // <-- THE FIX
              placeholder="e.g., React.js, Node.js" 
              required 
              value={name} 
              onChange={(e) => setName(e.target.value)} 
              className="h-11 pl-10 border-primary/20 focus-visible:ring-primary"
            />
          </div>
        </div>

        <Button type="submit" className="w-full h-11 text-md font-semibold mt-4 cursor-pointer" disabled={loading}>
          {loading ? "Saving..." : "Save Skill"}
        </Button>
      </form>
    </BaseModal>
  );
}