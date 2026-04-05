"use client";
import { useEffect, useState, useMemo } from "react";
import { useStore } from "@/store/useStore";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { CertificateModal } from "@/components/modals/CertificateModal";
import { ConfirmationModal } from "@/components/modals/ConfirmationModal";
import { CertificatesFilter } from "@/components/filters/CertificatesFilter";
import { CertificatesPagination } from "@/components/pagination/CertificatesPagination";
import { Trash2, Plus, Award, Globe, ShieldCheck, CheckCircle, ExternalLink } from "lucide-react";
import { toast } from "sonner";

export default function CertificatesPage() {
  const { certificates, fetchCertificates, deleteCertificate, isLoadingCertificates } = useStore();
  
  const [isModalOpen, setModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [certificateToDelete, setCertificateToDelete] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  useEffect(() => {
    fetchCertificates();
  }, [fetchCertificates]);

  const handleDeleteClick = (id, title) => {
    setCertificateToDelete({ id, title });
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    if (!certificateToDelete) return;
    try {
      await deleteCertificate(certificateToDelete.id);
      toast.success(`${certificateToDelete.title} deleted successfully.`);
      setIsDeleteModalOpen(false);
      setCertificateToDelete(null);
    } catch (error) {
      toast.error("Failed to delete certificate.");
    }
  };

  const filteredCertificates = useMemo(() => {
    return certificates.filter((c) => {
      const search = searchTerm.toLowerCase();
      const matchTitle = c.title.toLowerCase().includes(search);
      const matchIssuer = c.issuer.toLowerCase().includes(search);
      return matchTitle || matchIssuer;
    });
  }, [certificates, searchTerm]);

  const totalPages = Math.ceil(filteredCertificates.length / itemsPerPage);
  const paginatedCertificates = filteredCertificates.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  const totalCertificates = certificates.length;
  const uniqueIssuers = new Set(certificates.map((c) => c.issuer)).size;
  const recentCertificates = certificates.filter(c => {
    if (!c.date) return false;
    const certDate = new Date(c.date);
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);
    return certDate >= sixMonthsAgo;
  }).length;

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 relative">
      
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4 sm:gap-0">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground">Certifications</h1>
          <p className="text-sm text-muted-foreground mt-1">Manage your professional credentials and achievements.</p>
        </div>
        <Button 
          onClick={() => setModalOpen(true)} 
          className="shadow-md shadow-primary/20 hover:shadow-primary/40 cursor-pointer h-10 px-5 rounded-full text-sm font-bold transition-all duration-300 hover:scale-105"
        >
          <Plus className="mr-1.5 h-4 w-4" /> Add Certificate
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-6">
        <Card className="bg-card/50 border-primary/20 shadow-sm transition-all hover:shadow-md">
          <CardContent className="p-5 flex items-center gap-4">
            <div className="p-2.5 bg-primary/10 rounded-xl text-primary">
              <Award className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-bold uppercase tracking-wider">Total Certifications</p>
              <h2 className="text-xl font-extrabold text-foreground">{totalCertificates}</h2>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card/50 border-teal-500/20 shadow-sm transition-all hover:shadow-md">
          <CardContent className="p-5 flex items-center gap-4">
            <div className="p-2.5 bg-teal-500/10 rounded-xl text-teal-500">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-bold uppercase tracking-wider">Unique Issuers</p>
              <h2 className="text-xl font-extrabold text-foreground">{uniqueIssuers}</h2>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card/50 border-orange-500/20 shadow-sm transition-all hover:shadow-md">
          <CardContent className="p-5 flex items-center gap-4">
            <div className="p-2.5 bg-orange-500/10 rounded-xl text-orange-500">
              <CheckCircle className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-bold uppercase tracking-wider">Recent (Last 6 Months)</p>
              <h2 className="text-xl font-extrabold text-foreground">{recentCertificates}</h2>
            </div>
          </CardContent>
        </Card>
      </div>

      <CertificatesFilter searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

      {isLoadingCertificates ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mt-6">
          {[1, 2, 3].map((i) => (
            <Card key={i} className="overflow-hidden border-border/50 h-[280px] rounded-2xl">
              <Skeleton className="h-full w-full" />
            </Card>
          ))}
        </div>
      ) : paginatedCertificates.length === 0 ? (
        <div className="text-center py-20 bg-card/40 border border-dashed border-border/50 rounded-2xl mt-6">
          <Globe className="h-14 w-14 mx-auto text-muted-foreground opacity-30 mb-4" />
          <p className="text-muted-foreground text-sm font-medium">No certificates found matching your criteria.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 mt-6">
          {paginatedCertificates.map((cert) => (
            <Card 
              key={cert._id} 
              className="group relative h-[280px] overflow-hidden rounded-2xl border-0 bg-zinc-900 shadow-md transition-all duration-500 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-primary/20"
            >
              {cert.imageUrl ? (
                <img src={cert.imageUrl} alt={cert.title} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110" />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-zinc-800 to-zinc-950">
                  <Award className="h-12 w-12 text-zinc-700" />
                </div>
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/50 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-95" />

              <div className="absolute top-4 left-4 right-4 flex items-start justify-between z-20">
                <span className="rounded-full bg-white/10 backdrop-blur-md border border-white/20 px-2.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-white">
                  {cert.issuer}
                </span>

                <Button 
                  variant="destructive" 
                  size="icon" 
                  onClick={() => handleDeleteClick(cert._id, cert.title)} 
                  className="h-8 w-8 rounded-full shadow-lg opacity-0 -translate-y-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-5 z-20 flex flex-col justify-end">
                <div className="flex items-end justify-between gap-4">
                  <div className="flex-1 transition-transform duration-500 ease-out group-hover:-translate-y-1">
                    <h3 className="text-xl font-black text-white line-clamp-2 mb-0.5 shadow-sm leading-tight">
                      {cert.title}
                    </h3>
                    {cert.date && (
                      <p className="text-xs font-bold text-primary mt-1.5 flex items-center gap-1.5 opacity-90">
                        <ShieldCheck className="h-3.5 w-3.5" />
                        Issued: {new Date(cert.date).toLocaleDateString()}
                      </p>
                    )}
                  </div>

                  {cert.imageUrl && (
                    <div className="flex shrink-0 gap-2 pb-1 opacity-0 transition-all duration-300 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0">
                      <a
                        href={cert.imageUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/80 text-white backdrop-blur-md border border-primary/50 transition-all duration-300 hover:scale-110 hover:bg-primary shadow-md cursor-pointer"
                        title="View Certificate"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      <div className="mt-8">
        <CertificatesPagination currentPage={currentPage} totalPages={totalPages} setCurrentPage={setCurrentPage} />
      </div>

      <CertificateModal isOpen={isModalOpen} onClose={() => setModalOpen(false)} />

      <ConfirmationModal 
        isOpen={isDeleteModalOpen} 
        onClose={() => setIsDeleteModalOpen(false)} 
        onConfirm={confirmDelete} 
        title="Delete Certificate"
        message={`Are you sure you want to delete "${certificateToDelete?.title}"? This action cannot be undone.`}
      />
    </div>
  );
}