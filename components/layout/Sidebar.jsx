"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { useStore } from "@/store/useStore";
import { LayoutDashboard, Code2, Briefcase, Award, FileText, Mail, Settings, Globe, Building2 } from "lucide-react";

export function Sidebar() {
  const pathname = usePathname();
  const isSidebarOpen = useStore((state) => state.isSidebarOpen);

  const links = [
    { name: "Dashboard", href: "/", icon: LayoutDashboard },
    { name: "Experience", href: "/experience", icon: Building2 },
    { name: "Skills", href: "/skills", icon: Code2 },
    { name: "Projects", href: "/projects", icon: Briefcase },
    { name: "Certificates", href: "/certificates", icon: Award },
    { name: "Languages", href: "/languages", icon: Globe },
    { name: "Resume / CV", href: "/cv", icon: FileText },
    { name: "Messages", href: "/contact", icon: Mail },
    { name: "Settings", href: "/settings", icon: Settings },
  ];

  return (
    <aside 
      className={`border-r bg-card hidden lg:flex flex-col h-full shadow-sm z-10 transition-all duration-300 ease-in-out ${
        isSidebarOpen ? "w-64 min-w-[16rem]" : "w-20 min-w-[5rem]"
      }`}
    >
      <div className={`p-6 border-b flex items-center h-20 ${isSidebarOpen ? "justify-start" : "justify-center"}`}>
        <h1 className="text-2xl font-extrabold text-primary tracking-wider transition-all duration-300">
          {isSidebarOpen ? "BASIRAT." : "B."}
        </h1>
      </div>
      
      <nav className="flex-1 px-3 py-6 space-y-2 overflow-y-auto overflow-x-hidden">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = pathname === link.href;

          return (
            <Link key={link.name} href={link.href} title={!isSidebarOpen ? link.name : ""}>
              <Button 
                variant={isActive ? "default" : "ghost"} 
                className={`w-full h-11 mb-1 transition-all cursor-pointer ${
                  isSidebarOpen ? "justify-start px-4" : "justify-center px-0"
                } ${isActive ? "shadow-md shadow-primary/20" : "hover:bg-primary/10 hover:text-primary"}`}
              >
                <Icon className={`${isSidebarOpen ? "mr-3" : "mr-0"} h-5 w-5 flex-shrink-0`} /> 
                
                <span className={`font-medium whitespace-nowrap transition-all duration-300 ${
                  isSidebarOpen ? "opacity-100 w-auto inline-block" : "opacity-0 w-0 hidden"
                }`}>
                  {link.name}
                </span>
              </Button>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}