"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import Cookies from "js-cookie";
import { useStore } from "@/store/useStore";
import { ColorSwitcher } from "@/components/theme/ColorSwitcher";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { 
  Moon, Sun, LogOut, PanelLeftClose, PanelLeftOpen, 
  Menu, LayoutDashboard, Code2, Briefcase, Award, 
  FileText, Mail, Settings, Globe, Building2 
} from "lucide-react";
import { ConfirmationModal } from "../modals/ConfirmationModal";

const navLinks = [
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

export function Topbar() {
  const { setTheme, theme } = useTheme();
  const router = useRouter();
  const pathname = usePathname();
  
  const isSidebarOpen = useStore((state) => state.isSidebarOpen);
  const toggleSidebar = useStore((state) => state.toggleSidebar);

  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);

  const confirmLogout = () => {
    Cookies.remove("adminToken");
    setIsLogoutModalOpen(false);
    router.push("/login");
  };

  return (
    <>
      <header className="h-16 border-b flex items-center justify-between px-4 md:px-6 bg-card/80 backdrop-blur-md sticky top-0 z-20">
        
        <div className="flex items-center gap-3">
          <div className="lg:hidden block">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="cursor-pointer hover:text-primary transition-colors">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-60 p-0">
                <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
                <div className="p-6 border-b h-20 flex items-center">
                  <h1 className="text-2xl font-extrabold text-primary tracking-wider">BASIRAT.</h1>
                </div>
                <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
                  {navLinks.map((link) => {
                    const Icon = link.icon;
                    const isActive = pathname === link.href;
                    return (
                      <Link key={link.name} href={link.href}>
                        <Button 
                          variant={isActive ? "default" : "ghost"} 
                          className="w-full justify-start h-11 mb-1 cursor-pointer"
                        >
                          <Icon className="mr-3 h-5 w-5" /> 
                          <span className="font-medium">{link.name}</span>
                        </Button>
                      </Link>
                    );
                  })}
                </nav>
              </SheetContent>
            </Sheet>
          </div>

          <Button 
            variant="ghost" 
            size="icon" 
            onClick={toggleSidebar} 
            className="hidden lg:flex cursor-pointer hover:bg-primary/10 hover:text-primary transition-colors"
            title={isSidebarOpen ? "Collapse Sidebar" : "Expand Sidebar"}
          >
            {isSidebarOpen ? <PanelLeftClose className="h-5 w-5" /> : <PanelLeftOpen className="h-5 w-5" />}
          </Button>

          <h2 className="text-lg font-semibold tracking-wide hidden sm:block ml-2">Overview</h2>
        </div>
        
        <div className="flex items-center gap-2 md:gap-4">
          <div className="border-r border-border pr-2 md:pr-4 mr-1 md:mr-2">
            <ColorSwitcher />
          </div>

          <Button 
            variant="outline" 
            size="icon" 
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")} 
            className="rounded-full cursor-pointer hover:border-primary/50 hover:text-primary transition-all"
          >
            <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          </Button>

          <Button 
            size="sm" 
            onClick={() => setIsLogoutModalOpen(true)} 
            className="rounded-full px-3 md:px-4 shadow-sm cursor-pointer bg-red-600 text-white hover:bg-red-700 hover:text-white transition-all border-none"
          >
            <LogOut className="h-4 w-4 md:mr-2" /> 
            <span className="hidden md:inline">Logout</span>
          </Button>
        </div>
      </header>

      <ConfirmationModal
        isOpen={isLogoutModalOpen}
        onClose={() => setIsLogoutModalOpen(false)}
        onConfirm={confirmLogout}
        title="Confirm Logout"
        message="Are you sure you want to log out of the admin panel? You will need to enter your credentials again to access the dashboard."
        confirmText="Yes, Logout"
      />
    </>
  );
}