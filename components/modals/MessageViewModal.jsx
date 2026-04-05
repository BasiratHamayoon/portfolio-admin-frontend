"use client";
import { BaseModal } from "./BaseModal";
import { Button } from "@/components/ui/button";
import { User, Mail, Calendar, Tag, Reply } from "lucide-react";

export function MessageViewModal({ isOpen, onClose, message }) {
  if (!message) return null;

  // Safely encode the subject to handle spaces and special characters
  const replySubject = encodeURIComponent(`Re: ${message.subject}`);
  
  // Direct integration to open Gmail Compose window in a new tab
  const gmailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=${message.email}&su=${replySubject}`;

  return (
    <BaseModal isOpen={isOpen} onClose={onClose} title="Message Details">
      <div className="space-y-6 mt-4">
        
        {/* Header Info Box */}
        <div className="flex flex-col sm:flex-row gap-4 p-4 rounded-xl bg-muted/50 border border-border/50">
          <div className="flex-1 space-y-3">
            <div className="flex items-center gap-2 text-foreground">
              <User className="h-4 w-4 text-primary" />
              <span className="font-semibold text-sm">{message.name}</span>
            </div>
            <div className="flex items-center gap-2 text-foreground">
              <Mail className="h-4 w-4 text-primary" />
              <a href={gmailLink} target="_blank" rel="noopener noreferrer" className="text-sm hover:text-primary transition-colors cursor-pointer">
                {message.email}
              </a>
            </div>
          </div>
          <div className="flex-1 space-y-3 sm:border-l border-border/50 sm:pl-4">
            <div className="flex items-center gap-2 text-foreground">
              <Calendar className="h-4 w-4 text-primary" />
              <span className="text-sm">{new Date(message.createdAt).toLocaleString()}</span>
            </div>
            <div className="flex items-center gap-2 text-foreground">
              <Tag className="h-4 w-4 text-primary" />
              <span className="font-semibold text-sm line-clamp-1" title={message.subject}>{message.subject}</span>
            </div>
          </div>
        </div>

        {/* Message Body */}
        <div className="p-5 rounded-xl border border-border/50 bg-card/40 backdrop-blur-sm max-h-[40vh] overflow-y-auto">
          <p className="text-sm text-muted-foreground whitespace-pre-wrap leading-relaxed">
            {message.message}
          </p>
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-3 pt-2">
          <Button variant="outline" onClick={onClose} className="rounded-full px-6 cursor-pointer border border-border/50">
            Close
          </Button>
          
          {/* Reply Button (Opens Gmail Web perfectly styled to your theme) */}
          <a href={gmailLink} target="_blank" rel="noopener noreferrer">
            <Button className="rounded-full px-6 bg-primary text-primary-foreground shadow-lg shadow-primary/20 cursor-pointer transition-all hover:scale-105 hover:bg-primary/90">
              <Reply className="mr-2 h-4 w-4" /> Reply
            </Button>
          </a>
        </div>

      </div>
    </BaseModal>
  );
}