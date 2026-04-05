"use client";
import { useEffect, useState, useMemo } from "react";
import { useStore } from "@/store/useStore";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ExperienceModal } from "@/components/modals/ExperienceModal";
import { ConfirmationModal } from "@/components/modals/ConfirmationModal";
import { ExperienceFilter } from "@/components/filters/ExperienceFilter";
import { ExperiencePagination } from "@/components/pagination/ExperiencePagination";
import { Trash2, Plus, Briefcase, Calendar, Building2, Globe, Clock, Target } from "lucide-react";
import { toast } from "sonner";

export default function ExperiencePage() {
  const { experiences, fetchExperiences, deleteExperience, isLoadingExperiences } = useStore();
  
  const [isModalOpen, setModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [experienceToDelete, setExperienceToDelete] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  useEffect(() => {
    fetchExperiences();
  }, [fetchExperiences]);

  const handleDeleteClick = (id, role, company) => {
    setExperienceToDelete({ id, title: `${role} at ${company}` });
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    if (!experienceToDelete) return;
    try {
      await deleteExperience(experienceToDelete.id);
      toast.success(`${experienceToDelete.title} removed successfully.`);
      setIsDeleteModalOpen(false);
      setExperienceToDelete(null);
    } catch (error) {
      toast.error("Failed to remove experience.");
    }
  };

  const filteredExperiences = useMemo(() => {
    return experiences.filter((e) => {
      const search = searchTerm.toLowerCase();
      return e.role.toLowerCase().includes(search) || e.company.toLowerCase().includes(search);
    });
  }, [experiences, searchTerm]);

  const totalPages = Math.ceil(filteredExperiences.length / itemsPerPage);
  const paginatedExperiences = filteredExperiences.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  const totalRoles = experiences.length;
  const currentRoles = experiences.filter(e => e.endDate.toLowerCase() === "present").length;

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 relative">
      
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4 sm:gap-0">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground">Work Experience</h1>
          <p className="text-sm text-muted-foreground mt-1">Manage your professional career timeline and roles.</p>
        </div>
        <Button
          onClick={() => setModalOpen(true)}
          className="shadow-md shadow-primary/20 hover:shadow-primary/40 cursor-pointer h-10 px-5 rounded-full text-sm font-bold transition-all duration-300 hover:scale-105"
        >
          <Plus className="mr-1.5 h-4 w-4" /> Add Experience
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-6">
        <Card className="bg-card/50 border-primary/20 shadow-sm transition-all hover:shadow-md">
          <CardContent className="p-5 flex items-center gap-4">
            <div className="p-2.5 bg-primary/10 rounded-xl text-primary">
              <Briefcase className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-bold uppercase tracking-wider">Total Roles</p>
              <h2 className="text-xl font-extrabold text-foreground">{totalRoles}</h2>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card/50 border-teal-500/20 shadow-sm transition-all hover:shadow-md">
          <CardContent className="p-5 flex items-center gap-4">
            <div className="p-2.5 bg-teal-500/10 rounded-xl text-teal-500">
              <Clock className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-bold uppercase tracking-wider">Current Roles</p>
              <h2 className="text-xl font-extrabold text-foreground">{currentRoles}</h2>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card/50 border-orange-500/20 shadow-sm transition-all hover:shadow-md">
          <CardContent className="p-5 flex items-center gap-4">
            <div className="p-2.5 bg-orange-500/10 rounded-xl text-orange-500">
              <Target className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-bold uppercase tracking-wider">Career Timeline</p>
              <h2 className="text-xl font-extrabold text-foreground">Active</h2>
            </div>
          </CardContent>
        </Card>
      </div>

      <ExperienceFilter searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

      {isLoadingExperiences ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mt-6">
          {[1, 2, 3, 4].map((i) => (
            <Card key={i} className="border-border/50 h-[200px] rounded-2xl">
              <Skeleton className="h-full w-full" />
            </Card>
          ))}
        </div>
      ) : paginatedExperiences.length === 0 ? (
        <div className="text-center py-20 bg-card/40 border border-dashed border-border/50 rounded-2xl mt-6">
          <Globe className="h-14 w-14 mx-auto text-muted-foreground opacity-30 mb-4" />
          <p className="text-muted-foreground text-sm font-medium">No experience found matching your criteria.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mt-6">
          {paginatedExperiences.map((exp) => (
            <Card
              key={exp._id}
              className="group relative overflow-hidden rounded-2xl border border-border/40 bg-card/40 backdrop-blur-sm shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/10 hover:border-primary/30"
            >
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex gap-4 items-center">
                    <div className="h-12 w-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                      <Building2 className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-extrabold text-foreground tracking-tight line-clamp-1">{exp.role}</h3>
                      <p className="text-sm font-bold text-primary line-clamp-1">{exp.company}</p>
                    </div>
                  </div>
                  
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleDeleteClick(exp._id, exp.role, exp.company)}
                    className="h-8 w-8 rounded-full text-destructive/50 hover:bg-destructive/10 hover:text-destructive opacity-0 group-hover:opacity-100 transition-all cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>

                <div className="flex items-center gap-1.5 text-[11px] font-bold text-muted-foreground uppercase tracking-wider mb-4 bg-muted/50 w-fit px-2.5 py-1 rounded-md border border-border/50">
                  <Calendar className="h-3 w-3" />
                  {exp.startDate} — {exp.endDate}
                </div>

                <p className="text-sm text-muted-foreground line-clamp-3 mb-5 leading-relaxed">
                  {exp.description}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-border/50">
                  {exp.technologies?.slice(0, 4).map((tech, idx) => (
                    <span
                      key={idx}
                      className="rounded-md bg-secondary/50 border border-border/50 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-secondary-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                  {exp.technologies?.length > 4 && (
                    <span className="rounded-md bg-primary/10 border border-primary/20 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-primary">
                      +{exp.technologies.length - 4} More
                    </span>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <div className="mt-8">
        <ExperiencePagination
          currentPage={currentPage}
          totalPages={totalPages}
          setCurrentPage={setCurrentPage}
        />
      </div>

      <ExperienceModal isOpen={isModalOpen} onClose={() => setModalOpen(false)} />

      <ConfirmationModal 
        isOpen={isDeleteModalOpen} 
        onClose={() => setIsDeleteModalOpen(false)} 
        onConfirm={confirmDelete} 
        title="Delete Experience"
        message={`Are you sure you want to remove "${experienceToDelete?.title}"? This action cannot be undone.`}
      />
    </div>
  );
}