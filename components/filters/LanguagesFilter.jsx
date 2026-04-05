import { BaseFilter } from "./BaseFilter";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

export function LanguagesFilter({ searchTerm, setSearchTerm }) {
  return (
    <BaseFilter>
      <div className="relative w-full sm:w-80">
        <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input 
          name="languageSearch"
          autoComplete="off"
          placeholder="Search languages..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-9 h-10 cursor-text focus-visible:ring-primary"
        />
      </div>
    </BaseFilter>
  );
}