"use client";
import { useEffect, useState, useRef } from "react";
import { useStore } from "@/store/useStore";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ConfirmationModal } from "@/components/modals/ConfirmationModal";
import { FileText, UploadCloud, Download, ExternalLink, Calendar, CheckCircle, AlertCircle, FileUp, Loader2, Trash2 } from "lucide-react";
import { toast } from "sonner";

export default function CvPage() {
  const { cv, fetchCv, uploadCv, deleteCv, isLoadingCv } = useStore();
  const [file, setFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const fileInputRef = useRef(null);

  useEffect(() => {
    fetchCv();
  }, [fetchCv]);

  const getFileUrl = (filePath) => {
    if (!filePath) return "";
    if (filePath.startsWith("http")) return filePath;
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
    const baseUrl = apiUrl.replace(/\/api\/?$/, '');
    const cleanPath = filePath.replace(/\\/g, '/').replace(/^\//, '');
    return `${baseUrl}/${cleanPath}`;
  };

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (selected && selected.type === "application/pdf") {
      setFile(selected);
    } else {
      toast.error("Invalid file type. Please select a PDF document.");
      setFile(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleUpload = async () => {
    if (!file) {
      toast.error("Please select a PDF file first.");
      return;
    }
    setIsUploading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      await uploadCv(formData);
      toast.success("Resume updated successfully!");
      setFile(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to upload resume.");
    } finally {
      setIsUploading(false);
    }
  };

  const confirmDelete = async () => {
    try {
      await deleteCv();
      toast.success("Resume deleted successfully!");
      setIsDeleteModalOpen(false);
    } catch (error) {
      toast.error("Failed to delete resume.");
    }
  };

  const handleDownload = () => {
    if (!cv?.resumeUrl) return;
    const url = getFileUrl(cv.resumeUrl);
    let downloadUrl = url;
    if (url.includes("cloudinary.com") && url.includes("/upload/")) {
        downloadUrl = url.replace("/upload/", "/upload/fl_attachment/");
    }
    const link = document.createElement("a");
    link.href = downloadUrl;
    link.download = `Resume_${new Date().toISOString().split('T')[0]}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 relative">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4 sm:gap-0">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground">Resume / CV</h1>
          <p className="text-muted-foreground mt-1">Manage your downloadable professional resume.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
        <Card className={`bg-card/50 shadow-sm border ${cv ? 'border-primary/20' : 'border-destructive/20'}`}>
          <CardContent className="p-6 flex items-center gap-4">
            <div className={`p-3 rounded-lg ${cv ? 'bg-primary/10 text-primary' : 'bg-destructive/10 text-destructive'}`}>
              {cv ? <CheckCircle className="h-6 w-6" /> : <AlertCircle className="h-6 w-6" />}
            </div>
            <div>
              <p className="text-sm text-muted-foreground font-medium">Status</p>
              <h2 className="text-xl font-bold">{cv ? "Active / Uploaded" : "Not Uploaded"}</h2>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card/50 border-teal-500/20 shadow-sm">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-teal-500/10 rounded-lg text-teal-500">
              <Calendar className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground font-medium">Last Updated</p>
              <h2 className="text-xl font-bold">
                {cv?.updatedAt ? new Date(cv.updatedAt).toLocaleDateString() : "N/A"}
              </h2>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card/50 border-orange-500/20 shadow-sm">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-orange-500/10 rounded-lg text-orange-500">
              <FileText className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground font-medium">File Format</p>
              <h2 className="text-xl font-bold">PDF Document</h2>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="relative overflow-hidden rounded-2xl border border-border/50 bg-card shadow-xl group">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-muted opacity-90" />
          
          <CardContent className="p-10 flex flex-col h-full items-center justify-center relative z-10 min-h-[400px]">
            {isLoadingCv ? (
              <div className="w-full flex flex-col items-center gap-6">
                <Skeleton className="h-32 w-24 rounded-md" />
                <Skeleton className="h-6 w-48" />
                <div className="flex gap-4">
                  <Skeleton className="h-10 w-32 rounded-full" />
                  <Skeleton className="h-10 w-32 rounded-full" />
                </div>
              </div>
            ) : cv ? (
              <>
                <div className="absolute top-4 right-4">
                  <Button 
                    variant="destructive" 
                    size="icon" 
                    onClick={() => setIsDeleteModalOpen(true)}
                    className="h-10 w-10 rounded-full shadow-lg hover:scale-105 transition-all cursor-pointer"
                    title="Delete Resume"
                  >
                    <Trash2 className="h-5 w-5" />
                  </Button>
                </div>

                <div className="relative mb-8 transition-transform duration-500 group-hover:-translate-y-2">
                  <div className="absolute -inset-4 bg-primary/20 blur-2xl rounded-full opacity-50 group-hover:opacity-100 transition-opacity" />
                  <div className="h-36 w-28 bg-background rounded-lg shadow-xl flex items-center justify-center relative z-10 border border-border">
                    <FileText className="h-12 w-12 text-primary opacity-80" />
                    <div className="absolute bottom-4 left-4 right-4 h-1 bg-border rounded-full" />
                    <div className="absolute bottom-6 left-4 right-8 h-1 bg-border rounded-full" />
                    <div className="absolute bottom-8 left-4 right-12 h-1 bg-border rounded-full" />
                  </div>
                </div>

                <h3 className="text-2xl font-black text-foreground mb-2">Current Resume.pdf</h3>
                <p className="text-muted-foreground mb-8 text-sm">
                  Uploaded on {new Date(cv.createdAt).toLocaleString()}
                </p>

                <div className="flex flex-wrap items-center justify-center gap-4">
                  <a href={getFileUrl(cv.resumeUrl)} target="_blank" rel="noopener noreferrer">
                    <Button className="h-12 px-6 rounded-full bg-background text-foreground hover:bg-muted border border-border/50 font-bold transition-all hover:scale-105 shadow-xl cursor-pointer">
                      <ExternalLink className="mr-2 h-5 w-5" /> View Live
                    </Button>
                  </a>
                  
                  <Button 
                    onClick={handleDownload}
                    className="h-12 px-6 rounded-full bg-primary/80 text-white hover:bg-primary border border-primary/50 font-bold transition-all hover:scale-105 shadow-xl cursor-pointer"
                  >
                    <Download className="mr-2 h-5 w-5" /> Download
                  </Button>
                </div>
              </>
            ) : (
              <div className="text-center flex flex-col items-center">
                <AlertCircle className="h-16 w-16 mb-4 opacity-50 text-destructive" />
                <h3 className="text-xl font-bold text-foreground mb-2">No Resume Found</h3>
                <p className="text-muted-foreground">Upload a PDF document to see it here.</p>
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="rounded-2xl border border-border/50 bg-card/40 backdrop-blur-sm shadow-lg overflow-hidden flex flex-col">
          <div className="p-6 border-b border-border/50 bg-muted/30">
            <h3 className="text-xl font-extrabold text-foreground">Upload New Resume</h3>
            <p className="text-sm text-muted-foreground mt-1">This will replace your currently active resume.</p>
          </div>
          
          <CardContent className="p-8 flex-1 flex flex-col justify-center">
            <div 
              className={`border-2 border-dashed rounded-xl p-10 flex flex-col items-center justify-center text-center transition-all duration-300 ${
                file ? 'border-primary bg-primary/5' : 'border-border/60 hover:border-primary/50 hover:bg-muted/50'
              }`}
            >
              <input 
                type="file" 
                accept="application/pdf" 
                className="hidden" 
                ref={fileInputRef}
                onChange={handleFileChange}
              />
              
              {file ? (
                <>
                  <div className="h-16 w-16 rounded-full bg-primary/20 flex items-center justify-center mb-4 text-primary">
                    <FileUp className="h-8 w-8" />
                  </div>
                  <h4 className="text-lg font-bold text-foreground mb-1">File Selected</h4>
                  <p className="text-sm text-muted-foreground font-medium mb-6">{file.name}</p>
                  
                  <div className="flex gap-3">
                    <Button 
                      variant="outline" 
                      onClick={() => {
                        setFile(null);
                        if(fileInputRef.current) fileInputRef.current.value = "";
                      }}
                      className="rounded-full px-6 cursor-pointer"
                    >
                      Cancel
                    </Button>
                    <Button 
                      onClick={handleUpload} 
                      disabled={isUploading}
                      className="rounded-full px-6 bg-primary text-primary-foreground shadow-lg shadow-primary/20 cursor-pointer"
                    >
                      {isUploading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Uploading...</> : "Confirm Upload"}
                    </Button>
                  </div>
                </>
              ) : (
                <>
                  <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center mb-4 text-muted-foreground">
                    <UploadCloud className="h-8 w-8" />
                  </div>
                  <h4 className="text-lg font-bold text-foreground mb-2">Drag & drop or browse</h4>
                  <p className="text-sm text-muted-foreground mb-6 max-w-xs">
                    Supports PDF documents only. Max file size recommended: 5MB.
                  </p>
                  <Button 
                    onClick={() => fileInputRef.current?.click()}
                    className="rounded-full px-8 shadow-sm cursor-pointer"
                    variant="secondary"
                  >
                    Select PDF File
                  </Button>
                </>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      <ConfirmationModal 
        isOpen={isDeleteModalOpen} 
        onClose={() => setIsDeleteModalOpen(false)} 
        onConfirm={confirmDelete} 
        title="Delete Resume"
        message="Are you sure you want to permanently delete your resume? This action cannot be undone and your resume will no longer be visible on your public portfolio."
      />
    </div>
  );
}