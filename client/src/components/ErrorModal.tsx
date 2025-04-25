import { AlertTriangle, X } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

interface ErrorModalProps {
  message: string;
  isOpen: boolean;
  onClose: () => void;
}

export default function ErrorModal({ message, isOpen, onClose }: ErrorModalProps) {
  return (
    <AlertDialog open={isOpen} onOpenChange={onClose}>
      <AlertDialogContent>
        <AlertDialogHeader className="flex flex-row items-center gap-2 text-destructive">
          <AlertTriangle className="h-5 w-5" />
          <AlertDialogTitle>Error</AlertDialogTitle>
        </AlertDialogHeader>
        <AlertDialogDescription className="text-foreground py-4">
          {message}
        </AlertDialogDescription>
        <AlertDialogFooter>
          <AlertDialogAction onClick={onClose}>Close</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
