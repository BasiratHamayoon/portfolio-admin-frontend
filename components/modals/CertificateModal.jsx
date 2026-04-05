"use client";
import { useState } from "react";
import { BaseModal } from "./BaseModal";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useStore } from "@/store/useStore";
import { toast } from "sonner";
import { Award, Building, Calendar, Image as ImageIcon } from "lucide-react";

export function CertificateModal({ isOpen, onClose }) {
  const { addCertificate } = useStore();
  const [title, setTitle] = useState("");
  const [issuer, setIssuer] = useState("");
  const [date, setDate] = useState("");
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData();
    formData.append("title", title);
    formData.append("issuer", issuer);
    if (date) formData.append("date", date);
    if (image) formData.append("image", image);

    try {
      await addCertificate(formData);
      toast.success("Certificate added successfully!");
      setTitle("");
      setIssuer("");
      setDate("");
      setImage(null);
      onClose();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to add certificate");
    } finally {
      setLoading(false);
    }
  };

  return (
    <BaseModal isOpen={isOpen} onClose={onClose} title="Add New Certificate">
      <form onSubmit={handleSubmit} className="space-y-4 mt-2" autoComplete="off">
        <div className="space-y-2">
          <Label className="text-muted-foreground uppercase text-xs font-bold tracking-wider">Title</Label>
          <div className="relative">
            <Award className="absolute left-3 top-3 h-5 w-5 text-primary/50" />
            <Input name="certTitle" required value={title} onChange={(e) => setTitle(e.target.value)} className="h-11 pl-10 border-primary/20 focus-visible:ring-primary" placeholder="AWS Certified Solutions Architect" />
          </div>
        </div>

        <div className="space-y-2">
          <Label className="text-muted-foreground uppercase text-xs font-bold tracking-wider">Issuer</Label>
          <div className="relative">
            <Building className="absolute left-3 top-3 h-5 w-5 text-primary/50" />
            <Input name="certIssuer" required value={issuer} onChange={(e) => setIssuer(e.target.value)} className="h-11 pl-10 border-primary/20 focus-visible:ring-primary" placeholder="Amazon Web Services" />
          </div>
        </div>

        <div className="space-y-2">
          <Label className="text-muted-foreground uppercase text-xs font-bold tracking-wider">Date Achieved</Label>
          <div className="relative">
            <Calendar className="absolute left-3 top-3 h-5 w-5 text-primary/50" />
            <Input name="certDate" type="date" value={date} onChange={(e) => setDate(e.target.value)} className="h-11 pl-10 border-primary/20 focus-visible:ring-primary block w-full" />
          </div>
        </div>

        <div className="space-y-2">
          <Label className="text-muted-foreground uppercase text-xs font-bold tracking-wider">Certificate Image</Label>
          <div className="relative">
            <ImageIcon className="absolute left-3 top-3 h-5 w-5 text-primary/50" />
            <Input name="certImage" type="file" accept="image/*" onChange={(e) => setImage(e.target.files[0])} className="h-11 pl-10 pt-2 border-primary/20 focus-visible:ring-primary cursor-pointer" />
          </div>
        </div>

        <Button type="submit" className="w-full h-11 text-md font-semibold mt-4" disabled={loading}>
          {loading ? "Uploading..." : "Save Certificate"}
        </Button>
      </form>
    </BaseModal>
  );
}