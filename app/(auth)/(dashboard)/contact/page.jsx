"use client";
import { useEffect, useState, useMemo } from "react";
import { useStore } from "@/store/useStore";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { MessagesFilter } from "@/components/filters/MessagesFilter";
import { MessagesPagination } from "@/components/pagination/MessagesPagination";
import { ConfirmationModal } from "@/components/modals/ConfirmationModal";
import { MessageViewModal } from "@/components/modals/MessageViewModal";
import { Mail, Trash2, Calendar, User, Eye, Inbox, Users, Mailbox } from "lucide-react";
import { toast } from "sonner";

export default function MessagesPage() {
  const { messages, fetchMessages, deleteMessage, isLoadingMessages } = useStore();
  
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const [selectedMessage, setSelectedMessage] = useState(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  
  const [messageToDelete, setMessageToDelete] = useState(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  useEffect(() => {
    fetchMessages();
  }, [fetchMessages]);

  const handleDeleteClick = (message) => {
    setMessageToDelete(message);
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    if (!messageToDelete) return;
    try {
      await deleteMessage(messageToDelete._id);
      toast.success("Message deleted successfully!");
      setIsDeleteModalOpen(false);
      setMessageToDelete(null);
    } catch (error) {
      toast.error("Failed to delete message.");
    }
  };

  const handleViewClick = (message) => {
    setSelectedMessage(message);
    setIsViewModalOpen(true);
  };

  const filteredMessages = useMemo(() => {
    return messages.filter((m) => {
      const search = searchTerm.toLowerCase();
      return (
        m.name.toLowerCase().includes(search) ||
        m.email.toLowerCase().includes(search) ||
        m.subject.toLowerCase().includes(search)
      );
    });
  }, [messages, searchTerm]);

  const totalPages = Math.ceil(filteredMessages.length / itemsPerPage);
  const paginatedMessages = filteredMessages.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  const totalMessages = messages.length;
  const uniqueSenders = new Set(messages.map((m) => m.email)).size;
  const recentMessages = messages.filter(m => {
    const msgDate = new Date(m.createdAt);
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    return msgDate >= sevenDaysAgo;
  }).length;

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 relative">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4 sm:gap-0">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground">Inbox & Messages</h1>
          <p className="text-muted-foreground mt-1">Review and manage contact form submissions.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-6">
        <Card className="bg-card/50 border-primary/20 shadow-sm">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-primary/10 rounded-lg text-primary">
              <Inbox className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground font-medium">Total Messages</p>
              <h2 className="text-2xl font-bold">{totalMessages}</h2>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card/50 border-teal-500/20 shadow-sm">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-teal-500/10 rounded-lg text-teal-500">
              <Mailbox className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground font-medium">Last 7 Days</p>
              <h2 className="text-2xl font-bold">{recentMessages}</h2>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card/50 border-orange-500/20 shadow-sm">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-orange-500/10 rounded-lg text-orange-500">
              <Users className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground font-medium">Unique Contacts</p>
              <h2 className="text-2xl font-bold">{uniqueSenders}</h2>
            </div>
          </CardContent>
        </Card>
      </div>

      <MessagesFilter searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

      {isLoadingMessages ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Card key={i} className="overflow-hidden border-border/50 h-[240px] rounded-2xl p-6 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Skeleton className="h-10 w-10 rounded-full" />
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-32" />
                    <Skeleton className="h-3 w-24" />
                  </div>
                </div>
                <Skeleton className="h-5 w-3/4" />
                <Skeleton className="h-12 w-full" />
              </div>
            </Card>
          ))}
        </div>
      ) : paginatedMessages.length === 0 ? (
        <div className="text-center py-20 bg-card/40 border border-dashed border-border/50 rounded-2xl mt-6">
          <Mail className="h-16 w-16 mx-auto text-muted-foreground opacity-30 mb-4" />
          <p className="text-muted-foreground text-lg font-medium">Your inbox is empty.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
          {paginatedMessages.map((msg) => (
            <Card 
              key={msg._id} 
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-border/40 bg-card/40 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5"
            >
              <CardContent className="p-6 flex flex-col h-full">
                
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3 overflow-hidden">
                    <div className="h-10 w-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-lg shrink-0">
                      {msg.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="overflow-hidden">
                      <h4 className="font-bold text-foreground text-sm truncate">{msg.name}</h4>
                      <p className="text-xs text-muted-foreground truncate">{msg.email}</p>
                    </div>
                  </div>
                </div>

                <div className="flex-1">
                  <h3 className="font-extrabold text-foreground mb-2 text-base line-clamp-1 group-hover:text-primary transition-colors">
                    {msg.subject}
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                    {msg.message}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-border/50 flex items-center justify-between">
                  <div className="flex items-center text-xs text-muted-foreground font-medium">
                    <Calendar className="h-3.5 w-3.5 mr-1.5" />
                    {new Date(msg.createdAt).toLocaleDateString()}
                  </div>
                  <div className="flex gap-2 opacity-0 transition-all duration-300 translate-x-4 group-hover:opacity-100 group-hover:translate-x-0">
                    <Button 
                      variant="outline" 
                      size="icon" 
                      onClick={() => handleViewClick(msg)}
                      className="h-8 w-8 rounded-full border-border/50 hover:bg-primary/10 hover:text-primary hover:border-primary/30 cursor-pointer"
                      title="Read Message"
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button 
                      variant="destructive" 
                      size="icon" 
                      onClick={() => handleDeleteClick(msg)}
                      className="h-8 w-8 rounded-full shadow-sm hover:scale-110 transition-transform cursor-pointer"
                      title="Delete Message"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <div className="mt-8">
        <MessagesPagination 
          currentPage={currentPage} 
          totalPages={totalPages} 
          setCurrentPage={setCurrentPage} 
        />
      </div>

      <MessageViewModal 
        isOpen={isViewModalOpen} 
        onClose={() => setIsViewModalOpen(false)} 
        message={selectedMessage} 
      />

      <ConfirmationModal 
        isOpen={isDeleteModalOpen} 
        onClose={() => setIsDeleteModalOpen(false)} 
        onConfirm={confirmDelete} 
        title="Delete Message"
        message={`Are you sure you want to delete the message from ${messageToDelete?.name}? This action cannot be undone.`}
      />
    </div>
  );
}