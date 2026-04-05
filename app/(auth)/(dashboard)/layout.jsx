import { Sidebar } from "@/components/layout/Sidebar";
import { Topbar } from "@/components/layout/Topbar";

export default function DashboardLayout({ children }) {
  return (
    <div className="flex h-screen bg-background font-sans overflow-hidden">
      
      {/* Left Sidebar */}
      <Sidebar />

      {/* Right Content Area */}
      <main className="flex-1 flex flex-col relative h-full w-full">
        
        {/* Top Navigation */}
        <Topbar />
        
        {/* Main Page Content */}
        <div className="p-4 md:p-8 overflow-y-auto flex-1 bg-muted/20">
          <div className="max-w-7xl mx-auto pb-10">
            {children}
          </div>
        </div>

      </main>
    </div>
  );
}