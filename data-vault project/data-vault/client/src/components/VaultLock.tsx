import { useState } from "react";
import { Lock, Unlock, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { useSecrets } from "@/hooks/use-secrets";
import { decryptData } from "@/lib/encryption";

interface VaultLockProps {
  onUnlock: (password: string) => void;
}

export function VaultLock({ onUnlock }: VaultLockProps) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { data: secrets } = useSecrets();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (password.trim().length > 0) {
      // If there are secrets, try to decrypt the first one to verify password
      if (secrets && secrets.length > 0) {
        const testDecrypt = decryptData(secrets[0].encryptedContent, password);
        if (testDecrypt.startsWith("Error:")) {
          setError("Incorrect Master Password. Please try again.");
          return;
        }
      }
      onUnlock(password);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-md w-full bg-card/50 backdrop-blur-sm border border-primary/20 p-8 rounded-2xl shadow-2xl shadow-primary/5"
      >
        <div className="mb-6 flex justify-center">
          <div className="p-4 rounded-full bg-primary/10 ring-1 ring-primary/40 shadow-[0_0_15px_rgba(16,185,129,0.2)]">
            <Lock className="w-12 h-12 text-primary" />
          </div>
        </div>
        
        <h2 className="text-2xl font-bold font-mono tracking-tight text-foreground mb-2">Vault Locked</h2>
        <p className="text-muted-foreground mb-8">
          Enter your Master Password to decrypt your secure data. This key is never stored on our servers.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative group">
            <input
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (error) setError("");
              }}
              placeholder="Enter Master Password..."
              className={`w-full bg-background/50 border ${error ? 'border-destructive' : 'border-primary/20'} rounded-xl px-4 py-3 pl-4 pr-12 
                         focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50
                         placeholder:text-muted-foreground/50 text-lg font-mono transition-all duration-300`}
              autoFocus
            />
            <button 
              type="submit"
              disabled={!password}
              className="absolute right-2 top-2 p-1.5 rounded-lg bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground disabled:opacity-50 disabled:hover:bg-primary/10 disabled:hover:text-primary transition-all duration-200"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
          {error && (
            <motion.p 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-destructive text-sm font-mono mt-2"
            >
              {error}
            </motion.p>
          )}
        </form>

        <div className="mt-6 flex items-center justify-center gap-2 text-xs text-muted-foreground/60 font-mono">
          <Unlock className="w-3 h-3" />
          <span>Client-side AES-256 Encryption</span>
        </div>
      </motion.div>
    </div>
  );
}
