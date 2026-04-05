"use client";
import { useEffect, useState, useMemo } from "react";
import { useStore } from "@/store/useStore";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { LanguageModal } from "@/components/modals/LanguageModal";
import { LanguagesFilter } from "@/components/filters/LanguagesFilter";
import { LanguagesPagination } from "@/components/pagination/LanguagesPagination";
import { ConfirmationModal } from "@/components/modals/ConfirmationModal";
import { Trash2, Plus, Globe, MessageCircle, Mic } from "lucide-react";
import { toast } from "sonner";

export default function LanguagesPage() {
  const { languages, fetchLanguages, deleteLanguage, isLoadingLanguages } = useStore();
  
  const [isModalOpen, setModalOpen] = useState(false);
  const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);
  const [languageToDelete, setLanguageToDelete] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  useEffect(() => {
    fetchLanguages();
  }, [fetchLanguages]);

  const handleDeleteClick = (language) => {
    setLanguageToDelete(language);
    setDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    if (!languageToDelete) return;
    try {
      await deleteLanguage(languageToDelete._id);
      toast.success(`${languageToDelete.name} deleted successfully!`);
      setDeleteModalOpen(false);
      setLanguageToDelete(null);
    } catch (error) {
      toast.error("Failed to delete language.");
    }
  };

  // Filter & Pagination Logic
  const filteredLanguages = useMemo(() => {
    return languages.filter((l) => {
      const search = searchTerm.toLowerCase();
      return (
        l.name.toLowerCase().includes(search) || 
        l.proficiency.toLowerCase().includes(search)
      );
    });
  }, [languages, searchTerm]);

  const totalPages = Math.ceil(filteredLanguages.length / itemsPerPage);
  const paginatedLanguages = filteredLanguages.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  // Dynamic Statistics
  const totalLanguages = languages.length;
  const fluentCount = languages.filter(l => l.proficiency.includes("Native") || l.proficiency.includes("Fluent")).length;
  const professionalCount = languages.filter(l => l.proficiency.includes("Professional") || l.proficiency.includes("Intermediate")).length;

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 relative">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4 sm:gap-0">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground">Languages</h1>
          <p className="text-muted-foreground mt-1">Manage the languages you speak and your proficiency.</p>
        </div>
        <Button onClick={() => setModalOpen(true)} className="shadow-lg shadow-primary/20 hover:shadow-primary/40 cursor-pointer h-11 px-6 rounded-full">
          <Plus className="mr-2 h-5 w-5" /> Add Language
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-6">
        <Card className="bg-card/50 border-primary/20 shadow-sm transition-all hover:shadow-md">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-primary/10 rounded-xl text-primary"><Globe className="h-6 w-6" /></div>
            <div>
              <p className="text-sm text-muted-foreground font-medium">Total Languages</p>
              <h2 className="text-2xl font-bold">{totalLanguages}</h2>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-card/50 border-teal-500/20 shadow-sm transition-all hover:shadow-md">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-teal-500/10 rounded-xl text-teal-500"><MessageCircle className="h-6 w-6" /></div>
            <div>
              <p className="text-sm text-muted-foreground font-medium">Native / Fluent</p>
              <h2 className="text-2xl font-bold">{fluentCount}</h2>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card/50 border-orange-500/20 shadow-sm transition-all hover:shadow-md">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-orange-500/10 rounded-xl text-orange-500"><Mic className="h-6 w-6" /></div>
            <div>
              <p className="text-sm text-muted-foreground font-medium">Professional / Int.</p>
              <h2 className="text-2xl font-bold">{professionalCount}</h2>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filter Bar */}
      <LanguagesFilter searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

      {/* Grid Data */}
      {isLoadingLanguages ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
          {[1, 2, 3, 4, 5].map((i) => (
            <Card key={i} className="border-border/50 rounded-2xl">
              <CardContent className="p-6">
                <div className="flex justify-between items-start">
                  <div className="space-y-3 w-full">
                    <Skeleton className="h-8 w-8 rounded-full" />
                    <Skeleton className="h-6 w-32" />
                    <Skeleton className="h-4 w-24" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : paginatedLanguages.length === 0 ? (
        <div className="text-center py-20 bg-card/40 border border-dashed border-border/50 rounded-2xl mt-6">
          <Globe className="h-16 w-16 mx-auto text-muted-foreground opacity-30 mb-4" />
          <p className="text-muted-foreground text-lg font-medium">No languages found matching your criteria.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
          {paginatedLanguages.map((language) => (
            <Card key={language._id} className="group relative overflow-hidden border-border/40 bg-card/40 backdrop-blur-sm hover:border-primary/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/5 rounded-2xl">
              
              <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-primary/60 to-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <CardContent className="p-6 relative">
                <div className="flex justify-between items-start mb-4">
                  <div className="h-12 w-12 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                    <Globe className="h-6 w-6" />
                  </div>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={() => handleDeleteClick(language)} 
                    className="text-destructive/50 hover:text-destructive hover:bg-destructive/10 opacity-0 group-hover:opacity-100 transition-all cursor-pointer h-8 w-8 rounded-full"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>

                <div>
                  <h3 className="text-2xl font-extrabold text-foreground tracking-tight">{language.name}</h3>
                  <div className="mt-3 inline-block rounded-full bg-secondary/80 px-3 py-1 border border-border/50">
                    <p className="text-xs font-bold text-secondary-foreground uppercase tracking-wider">
                      {language.proficiency}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Pagination */}
      <div className="mt-8">
        <LanguagesPagination 
          currentPage={currentPage} 
          totalPages={totalPages} 
          setCurrentPage={setCurrentPage} 
        />
      </div>

      {/* Modals */}
      <LanguageModal isOpen={isModalOpen} onClose={() => setModalOpen(false)} />
      
      <ConfirmationModal 
        isOpen={isDeleteModalOpen} 
        onClose={() => setDeleteModalOpen(false)} 
        onConfirm={confirmDelete} 
        title="Delete Language"
        message={`Are you sure you want to remove ${languageToDelete?.name} from your profile? This action cannot be undone.`}
      />
    </div>
  );
}