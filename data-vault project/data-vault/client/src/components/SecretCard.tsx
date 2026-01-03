import { useState } from "react";
import { Trash2, Download, Lock, Unlock, FileCheck } from "lucide-react";
import { motion } from "framer-motion";
import { decryptData } from "@/lib/encryption";
import { useDeleteSecret } from "@/hooks/use-secrets";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

interface SecretCardProps {
  id: number;
  title: string;
  encryptedContent: string;
  masterKey: string;
  createdAt: string;
  fileName?: string;
  fileType?: string;
}

export function SecretCard({ id, title, encryptedContent, masterKey, createdAt, fileName, fileType }: SecretCardProps) {
  const [isDecrypting, setIsDecrypting] = useState(false);
  const deleteSecret = useDeleteSecret();
  const { toast } = useToast();

  const handleDownload = () => {
    setIsDecrypting(true);
    try {
      const decryptedData = decryptData(encryptedContent, masterKey);
      
      if (decryptedData.startsWith("Error:")) {
        toast({
          variant: "destructive",
          title: "Decryption Failed",
          description: "Incorrect master password or corrupted data.",
        });
        return;
      }

      // Create download link
      const link = document.createElement("a");
      link.href = decryptedData;
      link.download = fileName || "decrypted_file";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      toast({
        title: "File Downloaded",
        description: "Your file has been decrypted and downloaded safely.",
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to decrypt and download file.",
      });
    } finally {
      setIsDecrypting(false);
    }
  };

  const handleDelete = async () => {
    try {
      await deleteSecret.mutateAsync(id);
      toast({
        title: "Deleted",
        description: "Encrypted file has been permanently removed",
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to delete file",
      });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      layout
      className="group relative bg-card border border-border/50 hover:border-primary/30 rounded-xl p-5 shadow-lg hover:shadow-primary/5 transition-all duration-300"
    >
      <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-muted-foreground hover:text-destructive"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent className="border-destructive/20 bg-card">
            <AlertDialogHeader>
              <AlertDialogTitle>Delete Encrypted File?</AlertDialogTitle>
              <AlertDialogDescription>
                This action cannot be undone. This will permanently delete "{title}".
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>

      <div className="mb-4">
        <h3 className="font-semibold text-lg text-foreground pr-10 truncate">{title}</h3>
        <p className="text-xs text-muted-foreground mt-1">
          {new Date(createdAt).toLocaleDateString()}
        </p>
      </div>

      <div className="relative bg-background/50 rounded-lg p-4 min-h-[80px] flex flex-col items-center justify-center border border-border/50 transition-all group/inner">
        <FileCheck className="w-8 h-8 text-primary/40 mb-2" />
        <span className="text-xs text-muted-foreground font-mono truncate max-w-full px-2">
          {fileName || "encrypted_data.bin"}
        </span>
        
        <div className="mt-3 w-full">
          <Button 
            variant="outline" 
            size="sm" 
            className="w-full gap-2 border-primary/20 hover:border-primary/50 hover:bg-primary/5"
            onClick={handleDownload}
            disabled={isDecrypting}
          >
            {isDecrypting ? (
              <Unlock className="w-3 h-3 animate-pulse" />
            ) : (
              <Download className="w-3 h-3" />
            )}
            Decrypt & Download
          </Button>
        </div>
      </div>

      <div className="absolute bottom-2 right-3">
        <Lock className="w-3 h-3 text-muted-foreground/20" />
      </div>
    </motion.div>
  );
}
