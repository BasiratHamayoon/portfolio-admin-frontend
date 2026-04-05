"use client";
import { useEffect, useState } from "react";
import { useStore } from "@/store/useStore";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { 
  Code2, Briefcase, Award, Mail, Building2, 
  ArrowRight, Activity, Globe, CheckCircle2, 
  FileText, Palette, Hand // <-- Added Hand icon
} from "lucide-react";

export default function DashboardOverview() {
  const { 
    skills, fetchSkills, isLoading,
    projects, fetchProjects, isLoadingProjects,
    certificates, fetchCertificates, isLoadingCertificates,
    messages, fetchMessages, isLoadingMessages,
    experiences, fetchExperiences, isLoadingExperiences
  } = useStore();

  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    fetchSkills();
    fetchProjects();
    fetchCertificates();
    fetchMessages();
    fetchExperiences();
  }, [fetchSkills, fetchProjects, fetchCertificates, fetchMessages, fetchExperiences]);

  // Show skeletons until data is ready to prevent layout shift
  const isGlobalLoading = isLoading || isLoadingProjects || isLoadingCertificates || isLoadingMessages || isLoadingExperiences || !isMounted;

  // Derived Statistics
  const liveProjectsCount = projects?.filter(p => p.liveLink)?.length || 0;
  const recentMessages = messages?.slice(0, 4) || []; // Get latest 4 messages
  const currentRole = experiences?.find(e => e.endDate?.toLowerCase() === 'present');

  const statCards = [
    { 
      title: "Total Skills", 
      value: skills?.length || 0, 
      desc: "Active tech stack items", 
      icon: Code2, 
      color: "text-primary", 
      bg: "bg-primary/10",
      link: "/skills"
    },
    { 
      title: "Live Projects", 
      value: liveProjectsCount, 
      desc: `Out of ${projects?.length || 0} total projects`, 
      icon: Globe, 
      color: "text-teal-500", 
      bg: "bg-teal-500/10",
      link: "/projects"
    },
    { 
      title: "Certifications", 
      value: certificates?.length || 0, 
      desc: "Verified achievements", 
      icon: Award, 
      color: "text-orange-500", 
      bg: "bg-orange-500/10",
      link: "/certificates"
    },
    { 
      title: "Total Messages", 
      value: messages?.length || 0, 
      desc: "Received from contact form", 
      icon: Mail, 
      color: "text-purple-500", 
      bg: "bg-purple-500/10",
      link: "/contact"
    }
  ];

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-8">
      
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-card/40 border border-border/50 p-6 sm:p-8 rounded-3xl shadow-sm backdrop-blur-sm">
        <div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground flex items-center gap-3">
            Welcome Back, Basirat! 
            {/* Animated Lucide Hand Icon */}
            <Hand 
              className="h-8 w-8 sm:h-10 sm:w-10 text-primary animate-wave inline-block origin-bottom-right fill-primary/20" 
              strokeWidth={2.5} 
            />
          </h1>
          <p className="text-muted-foreground mt-2 text-sm sm:text-base">
            Here is what's happening with your portfolio today.
          </p>
        </div>
        
        {currentRole && (
          <div className="flex items-center gap-3 bg-background px-4 py-2 rounded-2xl border border-border/50 shadow-sm">
            <div className="p-2 bg-primary/10 rounded-full">
              <Building2 className="h-4 w-4 text-primary" />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Current Role</span>
              <span className="text-sm font-extrabold text-foreground leading-tight">{currentRole.role}</span>
            </div>
          </div>
        )}
      </div>

      {/* Main Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {isGlobalLoading ? (
          Array.from({ length: 4 }).map((_, i) => (
            <Card key={i} className="rounded-2xl border-border/50">
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <Skeleton className="h-4 w-20" />
                  <Skeleton className="h-10 w-10 rounded-xl" />
                </div>
                <Skeleton className="h-8 w-12 mb-2" />
                <Skeleton className="h-3 w-32" />
              </CardContent>
            </Card>
          ))
        ) : (
          statCards.map((stat, i) => (
            <Link key={i} href={stat.link}>
              <Card className="group rounded-2xl border-border/40 bg-card/30 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/5 hover:border-primary/30 h-full cursor-pointer overflow-hidden relative">
                <div className="absolute top-0 right-0 p-4 opacity-0 -translate-x-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0">
                  <ArrowRight className={`h-5 w-5 ${stat.color}`} />
                </div>
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-6">
                    <h3 className="text-sm font-bold text-muted-foreground">{stat.title}</h3>
                    <div className={`p-2.5 rounded-xl ${stat.bg} ${stat.color} transition-transform duration-300 group-hover:scale-110`}>
                      <stat.icon className="h-5 w-5" />
                    </div>
                  </div>
                  <div>
                    <h2 className="text-3xl font-black text-foreground mb-1">{stat.value}</h2>
                    <p className="text-xs font-semibold text-muted-foreground">{stat.desc}</p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))
        )}
      </div>

      {/* Two Column Layout for Recent Data */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Recent Messages Panel */}
        <Card className="rounded-3xl border-border/50 bg-card/30 backdrop-blur-sm shadow-sm flex flex-col">
          <div className="p-6 border-b border-border/50 flex items-center justify-between bg-muted/20">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
              <h3 className="font-extrabold text-foreground tracking-wide">Recent Messages</h3>
            </div>
            <Link href="/contact">
              <Button variant="ghost" size="sm" className="text-xs font-bold text-primary hover:bg-primary/10">
                View All
              </Button>
            </Link>
          </div>
          
          <CardContent className="p-0 flex-1">
            {isGlobalLoading ? (
              <div className="p-6 space-y-4">
                {[1, 2, 3].map(i => (
                  <div key={i} className="flex gap-4 items-center">
                    <Skeleton className="h-10 w-10 rounded-full" />
                    <div className="space-y-2 flex-1">
                      <Skeleton className="h-4 w-1/3" />
                      <Skeleton className="h-3 w-2/3" />
                    </div>
                  </div>
                ))}
              </div>
            ) : recentMessages.length > 0 ? (
              <div className="divide-y divide-border/50">
                {recentMessages.map((msg) => (
                  <div key={msg._id} className="p-5 hover:bg-muted/30 transition-colors flex gap-4 items-start">
                    <div className="h-10 w-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-black text-lg shrink-0">
                      {msg.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="text-sm font-bold text-foreground truncate pr-4">{msg.name}</h4>
                        <span className="text-[10px] font-semibold text-muted-foreground whitespace-nowrap">
                          {new Date(msg.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-foreground/80 truncate mb-1">{msg.subject}</p>
                      <p className="text-xs text-muted-foreground line-clamp-1">{msg.message}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-10 text-center flex flex-col items-center justify-center h-full">
                <CheckCircle2 className="h-10 w-10 text-muted-foreground/30 mb-3" />
                <p className="text-sm font-semibold text-muted-foreground">Inbox is clear</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Quick Action / Portfolio Setup Guide */}
        <Card className="rounded-3xl border-border/50 bg-card/30 backdrop-blur-sm shadow-sm bg-gradient-to-br from-card/30 to-primary/5">
          <div className="p-6 border-b border-border/50 flex items-center gap-2 bg-muted/20">
            <Activity className="h-4 w-4 text-primary" />
            <h3 className="font-extrabold text-foreground tracking-wide">Quick Links</h3>
          </div>
          <CardContent className="p-6">
            <div className="space-y-3">
              <Link href="/projects" className="block">
                <div className="flex items-center justify-between p-4 rounded-2xl bg-background border border-border/50 hover:border-primary/50 hover:shadow-md transition-all group">
                  <div className="flex items-center gap-4">
                    <div className="p-2.5 bg-primary/10 text-primary rounded-xl group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      <Briefcase className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-foreground">Add New Project</h4>
                      <p className="text-xs text-muted-foreground">Showcase your latest work</p>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
              
              <Link href="/cv" className="block">
                <div className="flex items-center justify-between p-4 rounded-2xl bg-background border border-border/50 hover:border-teal-500/50 hover:shadow-md transition-all group">
                  <div className="flex items-center gap-4">
                    <div className="p-2.5 bg-teal-500/10 text-teal-500 rounded-xl group-hover:bg-teal-500 group-hover:text-white transition-colors">
                      <FileText className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-foreground">Update Resume</h4>
                      <p className="text-xs text-muted-foreground">Upload your latest CV</p>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-teal-500 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>

              <Link href="/settings" className="block">
                <div className="flex items-center justify-between p-4 rounded-2xl bg-background border border-border/50 hover:border-orange-500/50 hover:shadow-md transition-all group">
                  <div className="flex items-center gap-4">
                    <div className="p-2.5 bg-orange-500/10 text-orange-500 rounded-xl group-hover:bg-orange-500 group-hover:text-white transition-colors">
                      <Palette className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-foreground">Customize Appearance</h4>
                      <p className="text-xs text-muted-foreground">Change dashboard theme & colors</p>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-orange-500 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            </div>
          </CardContent>
        </Card>

      </div>
      
      {/* Global CSS for the waving hand animation */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes wave {
          0% { transform: rotate(0.0deg) }
          10% { transform: rotate(14.0deg) }
          20% { transform: rotate(-8.0deg) }
          30% { transform: rotate(14.0deg) }
          40% { transform: rotate(-4.0deg) }
          50% { transform: rotate(10.0deg) }
          60% { transform: rotate(0.0deg) }
          100% { transform: rotate(0.0deg) }
        }
        .animate-wave {
          animation: wave 2.5s infinite;
        }
      `}} />
    </div>
  );
}