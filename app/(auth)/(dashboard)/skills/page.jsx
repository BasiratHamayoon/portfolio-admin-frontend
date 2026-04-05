"use client";
import { useEffect, useState, useMemo } from "react";
import { useStore } from "@/store/useStore";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { SkillModal } from "@/components/modals/SkillModal";
import { ConfirmationModal } from "@/components/modals/ConfirmationModal";
import { SkillsFilter } from "@/components/filters/SkillsFilter";
import { SkillsPagination } from "@/components/pagination/SkillsPagination";
import { Trash2, Plus, Code2, MonitorPlay, Server } from "lucide-react";
import { toast } from "sonner";

export default function SkillsPage() {
  const { skills, fetchSkills, deleteSkill, isLoading } = useStore();
  const [isModalOpen, setModalOpen] = useState(false);
  
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [skillToDelete, setSkillToDelete] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  useEffect(() => {
    fetchSkills();
  }, [fetchSkills]);

  const handleDeleteClick = (id, name) => {
    setSkillToDelete({ id, name });
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    if (!skillToDelete) return;
    try {
      await deleteSkill(skillToDelete.id);
      toast.success(`${skillToDelete.name} has been removed.`);
      setIsDeleteModalOpen(false);
      setSkillToDelete(null);
    } catch (error) {
      toast.error("Failed to delete skill.");
    }
  };

  const uniqueCategories = useMemo(() => {
    return [...new Set(skills.map(s => s.category))];
  }, [skills]);

  const totalSkills = skills.length;
  const frontendSkills = skills.filter(s => s.category.toLowerCase().includes("front")).length;
  const backendSkills = skills.filter(s => s.category.toLowerCase().includes("back") || s.category.toLowerCase().includes("database")).length;

  const filteredSkills = useMemo(() => {
    return skills.filter(skill => {
      const matchesSearch = skill.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = filterCategory === "All" || skill.category === filterCategory;
      return matchesSearch && matchesCategory;
    });
  }, [skills, searchTerm, filterCategory]);

  const totalPages = Math.ceil(filteredSkills.length / itemsPerPage);
  const paginatedSkills = filteredSkills.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, filterCategory]);

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 relative">
      
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4 sm:gap-0">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground">Skills Directory</h1>
          <p className="text-muted-foreground mt-1">Manage and track your technical proficiencies.</p>
        </div>
        <Button onClick={() => setModalOpen(true)} className="shadow-lg shadow-primary/20 hover:shadow-primary/40 cursor-pointer h-11 px-6">
          <Plus className="mr-2 h-5 w-5" /> Add Skill
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-6">
        <Card className="bg-card/50 border-primary/20 shadow-sm">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-primary/10 rounded-lg text-primary"><Code2 className="h-6 w-6" /></div>
            <div>
              <p className="text-sm text-muted-foreground font-medium">Total Skills</p>
              <h2 className="text-2xl font-bold">{totalSkills}</h2>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-card/50 border-teal-500/20 shadow-sm">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-teal-500/10 rounded-lg text-teal-500"><MonitorPlay className="h-6 w-6" /></div>
            <div>
              <p className="text-sm text-muted-foreground font-medium">Frontend</p>
              <h2 className="text-2xl font-bold">{frontendSkills}</h2>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-card/50 border-orange-500/20 shadow-sm">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-orange-500/10 rounded-lg text-orange-500"><Server className="h-6 w-6" /></div>
            <div>
              <p className="text-sm text-muted-foreground font-medium">Backend</p>
              <h2 className="text-2xl font-bold">{backendSkills}</h2>
            </div>
          </CardContent>
        </Card>
      </div>

      <SkillsFilter 
        searchTerm={searchTerm} 
        setSearchTerm={setSearchTerm} 
        filterCategory={filterCategory} 
        setFilterCategory={setFilterCategory} 
        categories={uniqueCategories} 
      />

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Card key={i} className="border-border/50"><CardContent className="p-6 flex justify-between"><div className="space-y-3 w-full"><Skeleton className="h-4 w-20" /><Skeleton className="h-7 w-32" /></div><Skeleton className="h-10 w-10 rounded-md" /></CardContent></Card>
          ))}
        </div>
      ) : paginatedSkills.length === 0 ? (
        <div className="text-center py-16 bg-card/50 border border-dashed rounded-xl mt-6">
          <p className="text-muted-foreground">No skills found matching your criteria.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-6">
          {paginatedSkills.map((skill) => (
            <Card key={skill._id} className="group relative overflow-hidden border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-md hover:shadow-primary/5">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardContent className="p-6 flex justify-between items-center">
                <div>
                  <p className="text-xs text-primary font-bold uppercase tracking-wider mb-1">{skill.category}</p>
                  <h3 className="text-xl font-extrabold text-foreground">{skill.name}</h3>
                </div>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={() => handleDeleteClick(skill._id, skill.name)} 
                  className="text-destructive opacity-0 group-hover:opacity-100 transition-all cursor-pointer hover:bg-destructive/10 hover:scale-110"
                >
                  <Trash2 className="h-5 w-5" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <div className="mt-6">
        <SkillsPagination 
          currentPage={currentPage} 
          totalPages={totalPages} 
          setCurrentPage={setCurrentPage} 
        />
      </div>

      <SkillModal isOpen={isModalOpen} onClose={() => setModalOpen(false)} />

      <ConfirmationModal 
        isOpen={isDeleteModalOpen} 
        onClose={() => setIsDeleteModalOpen(false)} 
        onConfirm={confirmDelete} 
        title="Delete Skill"
        message={`Are you sure you want to remove ${skillToDelete?.name} from your skills? This action cannot be undone.`}
      />
    </div>
  );
}