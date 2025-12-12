import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/shared/ui/button";
import type { Toast as ToastType } from "@/shared/lib/toast/types";

interface ToastProps {
  toast: ToastType;
  onRemove: (id: string) => void;
}

const variantStyles = {
  success: "bg-green-50 border-green-200 text-green-800",
  error: "bg-red-50 border-red-200 text-red-800",
  info: "bg-blue-50 border-blue-200 text-blue-800",
};

const iconStyles = {
  success: "text-green-500",
  error: "text-red-500",
  info: "text-blue-500",
};

export function Toast({ toast, onRemove }: ToastProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [isLeaving, setIsLeaving] = useState(false);

  useEffect(() => {
    // Trigger entrance animation
    const timer = setTimeout(() => setIsVisible(true), 10);
    return () => clearTimeout(timer);
  }, []);

  const handleRemove = () => {
    setIsLeaving(true);
    setTimeout(() => onRemove(toast.id), 300);
  };

  const getIcon = () => {
    switch (toast.variant) {
      case "success":
        return (
          <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
            <title>Success icon</title>
            <path
              clipRule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
              fillRule="evenodd"
            />
          </svg>
        );
      case "error":
        return (
          <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
            <title>Error icon</title>
            <path
              clipRule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
              fillRule="evenodd"
            />
          </svg>
        );
      case "info":
        return (
          <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
            <title>Info icon</title>
            <path
              clipRule="evenodd"
              d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
              fillRule="evenodd"
            />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <div
      className={`relative flex items-start space-x-3 rounded-lg border p-4 shadow-lg transition-all duration-300 ease-in-out ${variantStyles[toast.variant]}
        ${isVisible && !isLeaving ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"}
        ${isLeaving ? "translate-x-full opacity-0" : ""}
      `}
      style={{
        transform:
          isVisible && !isLeaving ? "translateX(0)" : "translateX(100%)",
      }}
    >
      <div className={`flex-shrink-0 ${iconStyles[toast.variant]}`}>
        {getIcon()}
      </div>

      <div className="min-w-0 flex-1">
        <p className="font-medium text-sm">{toast.title}</p>
        {toast.description && (
          <p className="mt-1 text-sm opacity-90">{toast.description}</p>
        )}
      </div>

      <div className="flex-shrink-0">
        <Button
          className="h-6 w-6 p-0 hover:bg-black hover:bg-opacity-10"
          onClick={handleRemove}
          size="sm"
          variant="ghost"
        >
          <X className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
