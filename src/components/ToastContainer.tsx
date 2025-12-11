import { Toast } from "@/components/ui/toast";
import { useToast } from "@/contexts/ToastContext";

export function ToastContainer() {
  const { toasts, removeToast } = useToast();

  if (toasts.length === 0) {
    return null;
  }

  return (
    <div className="fixed right-4 bottom-4 z-50 space-y-2">
      {toasts.map((toast) => (
        <Toast key={toast.id} onRemove={removeToast} toast={toast} />
      ))}
    </div>
  );
}
