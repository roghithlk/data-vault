import { useState, useRef } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Plus, Loader2, ShieldCheck, FileUp, X } from "lucide-react";
import { useCreateSecret } from "@/hooks/use-secrets";
import { encryptData } from "@/lib/encryption";
import { useToast } from "@/hooks/use-toast";

interface CreateSecretDialogProps {
  masterKey: string;
}

export function CreateSecretDialog({ masterKey }: CreateSecretDialogProps) {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const createSecret = useCreateSecret();
  const { toast } = useToast();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      if (!title) {
        setTitle(selectedFile.name);
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title || !file) return;

    try {
      // Read file as base64
      const reader = new FileReader();
      reader.onload = async (event) => {
        const content = event.target?.result as string;
        const encryptedContent = encryptData(content, masterKey);
        
        await createSecret.mutateAsync({
          title,
          encryptedContent,
          fileName: file.name,
          fileType: file.type
        });

        toast({
          title: "File Encrypted",
          description: "Your file has been encrypted and stored securely.",
          variant: "default",
        });
        
        setOpen(false);
        setTitle("");
        setFile(null);
      };
      reader.readAsDataURL(file);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to encrypt file.",
        variant: "destructive",
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/20 transition-all duration-300">
          <Plus className="w-4 h-4 mr-2" />
          Secure File Upload
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md border-primary/20 bg-card/95 backdrop-blur-xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 font-mono text-primary">
            <ShieldCheck className="w-5 h-5" />
            Encrypt New File
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">Title</label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Identity Document, Private Key"
              className="w-full bg-background/50 border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">Select File</label>
            {!file ? (
              <div 
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-border rounded-lg p-8 text-center cursor-pointer hover:border-primary/50 hover:bg-primary/5 transition-all group"
              >
                <FileUp className="w-8 h-8 mx-auto text-muted-foreground group-hover:text-primary transition-colors" />
                <p className="mt-2 text-sm text-muted-foreground group-hover:text-foreground">Click to upload a file</p>
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleFileChange} 
                  className="hidden" 
                />
              </div>
            ) : (
              <div className="flex items-center justify-between p-3 bg-background/50 border border-border rounded-lg">
                <div className="flex items-center gap-3 overflow-hidden">
                  <FileUp className="w-5 h-5 text-primary shrink-0" />
                  <span className="text-sm truncate font-medium">{file.name}</span>
                </div>
                <Button 
                  type="button" 
                  variant="ghost" 
                  size="icon" 
                  onClick={() => setFile(null)}
                  className="h-8 w-8 text-muted-foreground hover:text-destructive"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            )}
          </div>
          <div className="pt-2 flex justify-end gap-2">
            <Button type="button" variant="ghost" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button 
              type="submit" 
              disabled={createSecret.isPending || !title || !file}
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              {createSecret.isPending ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Encrypting...
                </>
              ) : (
                "Encrypt & Upload"
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
