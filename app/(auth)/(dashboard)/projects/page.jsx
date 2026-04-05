"use client";
import { useEffect, useState, useMemo } from "react";
import { useStore } from "@/store/useStore";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ProjectModal } from "@/components/modals/ProjectModal";
import { ConfirmationModal } from "@/components/modals/ConfirmationModal";
import { ProjectsFilter } from "@/components/filters/ProjectsFilter";
import { ProjectsPagination } from "@/components/pagination/ProjectsPagination";
import { Trash2, Plus, Briefcase, Globe, ExternalLink, Cpu, MonitorPlay } from "lucide-react";
import { FiGithub } from "react-icons/fi";
import { toast } from "sonner";

export default function ProjectsPage() {
  const { projects, fetchProjects, deleteProject, isLoadingProjects } = useStore();
  
  const [isModalOpen, setModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [projectToDelete, setProjectToDelete] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  const handleDeleteClick = (id, title) => {
    setProjectToDelete({ id, title });
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    if (!projectToDelete) return;
    try {
      await deleteProject(projectToDelete.id);
      toast.success(`${projectToDelete.title} deleted successfully.`);
      setIsDeleteModalOpen(false);
      setProjectToDelete(null);
    } catch (error) {
      toast.error("Failed to delete project.");
    }
  };

  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      const search = searchTerm.toLowerCase();
      const matchTitle = p.title.toLowerCase().includes(search);
      const matchTech = p.technologies?.some((t) => t.toLowerCase().includes(search));
      return matchTitle || matchTech;
    });
  }, [projects, searchTerm]);

  const totalPages = Math.ceil(filteredProjects.length / itemsPerPage);
  const paginatedProjects = filteredProjects.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  const totalProjects = projects.length;
  const liveProjects = projects.filter((p) => p.liveLink).length;
  const uniqueTechnologies = new Set(projects.flatMap((p) => p.technologies || [])).size;

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 relative">
      
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4 sm:gap-0">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground">Projects Portfolio</h1>
          <p className="text-sm text-muted-foreground mt-1">Showcase your full-stack applications and professional work.</p>
        </div>
        <Button
          onClick={() => setModalOpen(true)}
          className="shadow-md shadow-primary/20 hover:shadow-primary/40 cursor-pointer h-10 px-5 rounded-full text-sm font-bold transition-all duration-300 hover:scale-105"
        >
          <Plus className="mr-1.5 h-4 w-4" /> Add Project
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-6">
        <Card className="bg-card/50 border-primary/20 shadow-sm transition-all hover:shadow-md">
          <CardContent className="p-5 flex items-center gap-4">
            <div className="p-2.5 bg-primary/10 rounded-xl text-primary">
              <Briefcase className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-bold uppercase tracking-wider">Total Projects</p>
              <h2 className="text-xl font-extrabold text-foreground">{totalProjects}</h2>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card/50 border-teal-500/20 shadow-sm transition-all hover:shadow-md">
          <CardContent className="p-5 flex items-center gap-4">
            <div className="p-2.5 bg-teal-500/10 rounded-xl text-teal-500">
              <MonitorPlay className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-bold uppercase tracking-wider">Live Deployments</p>
              <h2 className="text-xl font-extrabold text-foreground">{liveProjects}</h2>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card/50 border-orange-500/20 shadow-sm transition-all hover:shadow-md">
          <CardContent className="p-5 flex items-center gap-4">
            <div className="p-2.5 bg-orange-500/10 rounded-xl text-orange-500">
              <Cpu className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-bold uppercase tracking-wider">Tech Stack Size</p>
              <h2 className="text-xl font-extrabold text-foreground">{uniqueTechnologies}</h2>
            </div>
          </CardContent>
        </Card>
      </div>

      <ProjectsFilter searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

      {isLoadingProjects ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mt-6">
          {[1, 2, 3].map((i) => (
            <Card key={i} className="overflow-hidden border-border/50 h-[280px] rounded-2xl">
              <Skeleton className="h-full w-full" />
            </Card>
          ))}
        </div>
      ) : paginatedProjects.length === 0 ? (
        <div className="text-center py-20 bg-card/40 border border-dashed border-border/50 rounded-2xl mt-6">
          <Globe className="h-14 w-14 mx-auto text-muted-foreground opacity-30 mb-4" />
          <p className="text-muted-foreground text-sm font-medium">No projects found matching your criteria.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 mt-6">
          {paginatedProjects.map((project) => (
            <Card
              key={project._id}
              className="group relative h-[280px] overflow-hidden rounded-2xl border-0 bg-zinc-900 shadow-md transition-all duration-500 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-primary/20"
            >
              {project.imageUrl ? (
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-zinc-800 to-zinc-950">
                  <Briefcase className="h-12 w-12 text-zinc-700" />
                </div>
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/50 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-95" />

              <div className="absolute top-4 left-4 right-4 flex items-start justify-between z-20">
                <div className="flex flex-wrap gap-1.5 max-w-[75%]">
                  {project.technologies?.slice(0, 3).map((tech, idx) => (
                    <span
                      key={idx}
                      className="rounded-full bg-white/10 backdrop-blur-md border border-white/20 px-2.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-white"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies?.length > 3 && (
                    <span className="rounded-full bg-black/40 backdrop-blur-md border border-white/10 px-2.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-zinc-300">
                      +{project.technologies.length - 3}
                    </span>
                  )}
                </div>

                <Button
                  variant="destructive"
                  size="icon"
                  onClick={() => handleDeleteClick(project._id, project.title)}
                  className="h-8 w-8 rounded-full shadow-lg opacity-0 -translate-y-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-5 z-20 flex flex-col justify-end">
                <div className="flex items-end justify-between gap-4">
                  
                  <div className="flex-1 transition-transform duration-500 ease-out group-hover:-translate-y-1">
                    <h3 className="text-xl font-black text-white line-clamp-1 mb-0.5 shadow-sm">
                      {project.title}
                    </h3>
                    
                    <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 ease-in-out group-hover:grid-rows-[1fr]">
                      <div className="overflow-hidden">
                        <p className="text-xs text-zinc-300 line-clamp-2 mt-1.5 leading-relaxed opacity-0 transition-opacity duration-500 delay-100 group-hover:opacity-100">
                          {project.description}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex shrink-0 gap-2">
                    {project.githubLink && (
                      <a
                        href={project.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-md border border-white/20 transition-all duration-300 hover:scale-110 hover:bg-white hover:text-black shadow-md cursor-pointer"
                      >
                        <FiGithub className="h-4 w-4" />
                      </a>
                    )}
                    {project.liveLink && (
                      <a
                        href={project.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/80 text-white backdrop-blur-md border border-primary/50 transition-all duration-300 hover:scale-110 hover:bg-primary shadow-md cursor-pointer"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                  </div>

                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      <div className="mt-8">
        <ProjectsPagination
          currentPage={currentPage}
          totalPages={totalPages}
          setCurrentPage={setCurrentPage}
        />
      </div>

      <ProjectModal isOpen={isModalOpen} onClose={() => setModalOpen(false)} />

      <ConfirmationModal 
        isOpen={isDeleteModalOpen} 
        onClose={() => setIsDeleteModalOpen(false)} 
        onConfirm={confirmDelete} 
        title="Delete Project"
        message={`Are you sure you want to delete "${projectToDelete?.title}"? This action cannot be undone.`}
      />
    </div>
  );
}