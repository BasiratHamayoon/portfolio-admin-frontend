"use client";
import { useState, useRef } from "react";
import { BaseModal } from "./BaseModal";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useStore } from "@/store/useStore";
import { toast } from "sonner";
import { ImagePlus, Link as LinkIcon } from "lucide-react";
import { FiGithub } from "react-icons/fi";

export function ProjectModal({ isOpen, onClose }) {
  const { addProject } = useStore();
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    technologies: "",
    liveLink: "",
    githubLink: "",
    image: null,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    setFormData((prev) => ({ ...prev, image: e.target.files[0] }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Must use FormData for Multer/Cloudinary
      const submitData = new FormData();
      submitData.append("title", formData.title);
      submitData.append("description", formData.description);
      submitData.append("technologies", formData.technologies); // Sent as comma-separated string
      submitData.append("liveLink", formData.liveLink);
      submitData.append("githubLink", formData.githubLink);
      if (formData.image) submitData.append("image", formData.image);

      await addProject(submitData);
      toast.success("Project uploaded successfully!");
      
      // Reset Form
      setFormData({ title: "", description: "", technologies: "", liveLink: "", githubLink: "", image: null });
      if (fileInputRef.current) fileInputRef.current.value = "";
      onClose();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to upload project");
    } finally {
      setLoading(false);
    }
  };

  return (
    <BaseModal isOpen={isOpen} onClose={onClose} title="Add New Project">
      <form onSubmit={handleSubmit} className="space-y-4 mt-2" autoComplete="off">
        
        {/* Title & Description */}
        <div className="space-y-1">
          <Label className="text-xs uppercase font-bold text-muted-foreground">Project Title</Label>
          <Input name="title" required value={formData.title} onChange={handleChange} placeholder="e.g., E-Commerce App" />
        </div>

        <div className="space-y-1">
          <Label className="text-xs uppercase font-bold text-muted-foreground">Description</Label>
          {/* Custom Textarea styled like Shadcn Input */}
          <textarea
            name="description"
            required
            value={formData.description}
            onChange={handleChange}
            placeholder="What does this project do?"
            className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:cursor-not-allowed disabled:opacity-50"
          />
        </div>

        {/* Tech Stack */}
        <div className="space-y-1">
          <Label className="text-xs uppercase font-bold text-muted-foreground">Technologies (Comma separated)</Label>
          <Input name="technologies" required value={formData.technologies} onChange={handleChange} placeholder="React, Node.js, MongoDB" />
        </div>

        {/* Links */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <Label className="text-xs uppercase font-bold text-muted-foreground">Live URL</Label>
            <div className="relative">
              <LinkIcon className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input name="liveLink" value={formData.liveLink} onChange={handleChange} placeholder="https://..." className="pl-8" />
            </div>
          </div>
          <div className="space-y-1">
            <Label className="text-xs uppercase font-bold text-muted-foreground">GitHub URL</Label>
            <div className="relative">
              <FiGithub className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input name="githubLink" value={formData.githubLink} onChange={handleChange} placeholder="https://github.com/..." className="pl-8" />
            </div>
          </div>
        </div>

        {/* Image Upload */}
        <div className="space-y-1 pt-2">
          <Label className="text-xs uppercase font-bold text-muted-foreground flex items-center gap-2">
            <ImagePlus className="h-4 w-4" /> Project Image
          </Label>
          <Input type="file" accept="image/*" onChange={handleFileChange} ref={fileInputRef} className="cursor-pointer file:cursor-pointer" />
        </div>

        <Button type="submit" className="w-full h-11 text-md font-semibold mt-4 cursor-pointer" disabled={loading}>
          {loading ? "Uploading to Cloudinary..." : "Save Project"}
        </Button>
      </form>
    </BaseModal>
  );
}