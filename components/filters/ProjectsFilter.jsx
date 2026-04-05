import { BaseFilter } from "./BaseFilter";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

export function ProjectsFilter({ searchTerm, setSearchTerm }) {
  return (
    <BaseFilter>
      <div className="relative w-full sm:w-96">
        <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input 
          name="projectSearch"
          autoComplete="off"
          placeholder="Search projects by title or tech..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-9 h-10 cursor-text focus-visible:ring-primary"
        />
      </div>
    </BaseFilter>
  );
}