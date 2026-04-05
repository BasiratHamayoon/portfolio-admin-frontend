"use client";
import { Button } from "@/components/ui/button";
import { AlertCircle } from "lucide-react";

export function ConfirmationModal({ isOpen, onClose, onConfirm, title, message }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-card border border-border shadow-2xl rounded-2xl p-6 w-full max-w-md mx-4 animate-in zoom-in-95 duration-200">
        
        <div className="flex items-center gap-3 mb-4">
          <div className="p-3 bg-destructive/10 text-destructive rounded-full">
            <AlertCircle className="h-6 w-6" />
          </div>
          <h3 className="text-xl font-extrabold text-foreground">{title}</h3>
        </div>
        
        <p className="text-muted-foreground mb-8 text-sm leading-relaxed">
          {message}
        </p>
        
        <div className="flex justify-end gap-3">
          <Button 
            variant="outline" 
            onClick={onClose}
            className="rounded-full px-6 cursor-pointer"
          >
            Cancel
          </Button>
          <Button 
            variant="destructive" 
            onClick={onConfirm}
            className="rounded-full px-6 shadow-lg shadow-destructive/20 cursor-pointer"
          >
            Yes, Delete
          </Button>
        </div>
        
      </div>
    </div>
  );
}