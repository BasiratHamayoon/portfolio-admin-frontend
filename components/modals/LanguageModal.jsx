"use client";
import { useState } from "react";
import { BaseModal } from "./BaseModal";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useStore } from "@/store/useStore";
import { toast } from "sonner";
import { Globe, BarChart } from "lucide-react";

export function LanguageModal({ isOpen, onClose }) {
  const { addLanguage } = useStore();
  const [name, setName] = useState("");
  const [proficiency, setProficiency] = useState("Native/Bilingual");
  const [loading, setLoading] = useState(false);

  const proficiencies = [
    "Native/Bilingual",
    "Fluent",
    "Professional Working",
    "Intermediate",
    "Beginner"
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await addLanguage({ name, proficiency });
      toast.success(`${name} added successfully!`);
      setName("");
      setProficiency("Native/Bilingual");
      onClose();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to add language");
    } finally {
      setLoading(false);
    }
  };

  return (
    <BaseModal isOpen={isOpen} onClose={onClose} title="Add New Language">
      <form onSubmit={handleSubmit} className="space-y-5 mt-2" autoComplete="off">
        <div className="space-y-2">
          <Label className="text-muted-foreground uppercase text-xs font-bold tracking-wider">
            Language Name
          </Label>
          <div className="relative">
            <Globe className="absolute left-3 top-3 h-5 w-5 text-primary/50" />
            <Input 
              name="languageName"
              placeholder="e.g., English, Spanish, French" 
              required 
              value={name} 
              onChange={(e) => setName(e.target.value)} 
              className="h-11 pl-10 border-primary/20 focus-visible:ring-primary"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label className="text-muted-foreground uppercase text-xs font-bold tracking-wider">
            Proficiency Level
          </Label>
          <div className="relative">
            <BarChart className="absolute left-3 top-3 h-5 w-5 text-primary/50 pointer-events-none" />
            <select
              required
              value={proficiency}
              onChange={(e) => setProficiency(e.target.value)}
              className="w-full h-11 pl-10 pr-4 rounded-md border border-primary/20 bg-background focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer appearance-none"
            >
              {proficiencies.map((level) => (
                <option key={level} value={level}>{level}</option>
              ))}
            </select>
          </div>
        </div>

        <Button type="submit" className="w-full h-11 text-md font-semibold mt-4 cursor-pointer" disabled={loading}>
          {loading ? "Saving..." : "Save Language"}
        </Button>
      </form>
    </BaseModal>
  );
}