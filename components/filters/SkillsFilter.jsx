import { BaseFilter } from "./BaseFilter";
import { Input } from "@/components/ui/input";
import { Search, Filter } from "lucide-react";

export function SkillsFilter({ searchTerm, setSearchTerm, filterCategory, setFilterCategory, categories }) {
  return (
    <BaseFilter>
      {/* Search Input */}
      <div className="relative w-full sm:w-72">
        <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input 
          name="search"          // <-- Added name
          autoComplete="off"     // <-- THE FIX: Stops browser autofill
          placeholder="Search skills..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-9 h-10 cursor-text focus-visible:ring-primary"
        />
      </div>

      {/* Category Dropdown */}
      <div className="relative w-full sm:w-48 flex items-center">
        <Filter className="absolute left-3 h-4 w-4 text-muted-foreground pointer-events-none" />
        <select
          name="categoryFilter"  // <-- Added name
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
          className="w-full h-10 pl-9 pr-4 rounded-md border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer appearance-none"
        >
          <option value="All">All Categories</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>
    </BaseFilter>
  );
}