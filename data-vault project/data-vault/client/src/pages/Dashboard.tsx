import { useState } from "react";
import { useSecrets } from "@/hooks/use-secrets";
import { useAuth } from "@/hooks/use-auth";
import { VaultLock } from "@/components/VaultLock";
import { CreateSecretDialog } from "@/components/CreateSecretDialog";
import { SecretCard } from "@/components/SecretCard";
import { Button } from "@/components/ui/button";
import { LogOut, Shield, ShieldCheck, Search } from "lucide-react";
import { motion } from "framer-motion";

export default function Dashboard() {
  const { user, logout } = useAuth();
  const { data: secrets, isLoading } = useSecrets();
  const [masterKey, setMasterKey] = useState<string | null>(null);
  const [search, setSearch] = useState("");

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
          <p className="text-muted-foreground font-mono animate-pulse">Initializing Secure Context...</p>
        </div>
      </div>
    );
  }

  // 1. Vault Locked State
  if (!masterKey) {
    return (
      <div className="min-h-screen bg-background relative overflow-hidden">
        <div className="absolute inset-0 cyber-grid opacity-20 pointer-events-none" />
        
        {/* Header */}
        <header className="absolute top-0 w-full p-6 flex justify-between items-center z-10">
          <div className="flex items-center gap-2 text-primary font-bold text-xl tracking-tight">
            <Shield className="w-6 h-6" />
            <span>DataVault</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground hidden sm:inline-block">
              {user?.email}
            </span>
            <Button variant="ghost" size="sm" onClick={() => logout()} className="text-muted-foreground hover:text-destructive">
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </header>

        <VaultLock onUnlock={setMasterKey} />
      </div>
    );
  }

  // 2. Unlocked Vault State
  const filteredSecrets = secrets?.filter(s => 
    s.title.toLowerCase().includes(search.toLowerCase())
  ) || [];

  return (
    <div className="min-h-screen bg-background relative">
      <div className="fixed inset-0 cyber-grid opacity-10 pointer-events-none" />
      
      {/* Navbar */}
      <nav className="border-b border-border/40 bg-background/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2 text-primary font-bold text-xl tracking-tight">
              <ShieldCheck className="w-6 h-6" />
              <span>DataVault</span>
              <span className="ml-2 px-2 py-0.5 rounded-full bg-primary/10 text-primary text-[10px] uppercase tracking-wider font-mono border border-primary/20">
                Unlocked
              </span>
            </div>
            
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground hidden sm:inline-block font-mono">
                {user?.email}
              </span>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => {
                  setMasterKey(null); // Lock vault
                }} 
                className="text-muted-foreground hover:text-primary"
              >
                Lock Vault
              </Button>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => {
                  setMasterKey(null); // Lock vault
                  logout(); // Then sign out
                }} 
                className="text-muted-foreground hover:text-destructive"
              >
                <LogOut className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        
        {/* Controls */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div className="relative w-full sm:w-96 group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
            <input 
              type="text" 
              placeholder="Search secrets..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-card/50 border border-border rounded-xl pl-10 pr-4 py-2.5 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all"
            />
          </div>
          <CreateSecretDialog masterKey={masterKey} />
        </div>

        {/* Secrets Grid */}
        {filteredSecrets.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-20 text-center border border-dashed border-border/50 rounded-2xl bg-card/20"
          >
            <div className="p-4 bg-primary/5 rounded-full mb-4">
              <Shield className="w-8 h-8 text-primary/40" />
            </div>
            <h3 className="text-lg font-medium text-foreground mb-1">No secrets found</h3>
            <p className="text-muted-foreground max-w-sm mb-6">
              {search ? "No matches for your search." : "Your vault is empty. Add your first encrypted secret to get started."}
            </p>
            {!search && <CreateSecretDialog masterKey={masterKey} />}
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSecrets.map((secret) => (
              <SecretCard 
                key={secret.id} 
                id={secret.id}
                title={secret.title}
                encryptedContent={secret.encryptedContent}
                fileName={secret.fileName}
                fileType={secret.fileType}
                masterKey={masterKey} 
                createdAt={secret.createdAt ? new Date(secret.createdAt).toISOString() : new Date().toISOString()} 
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
