import { Button } from "@/components/ui/button";
import { Shield, Lock, FileKey, Server } from "lucide-react";
import { motion } from "framer-motion";

export default function Landing() {
  const handleLogin = () => {
    window.location.href = "/api/login";
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden flex flex-col">
      {/* Background Effects */}
      <div className="absolute inset-0 cyber-grid opacity-20 pointer-events-none" />
      <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Navbar */}
      <nav className="relative z-10 px-6 py-6 flex justify-between items-center max-w-7xl mx-auto w-full">
        <div className="flex items-center gap-2 text-primary font-bold text-xl tracking-tight">
          <Shield className="w-6 h-6" />
          <span>DataVault</span>
        </div>
        <Button onClick={handleLogin} variant="outline" className="border-primary/20 hover:bg-primary/10 hover:text-primary">
          Sign In
        </Button>
      </nav>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 relative z-10 text-center pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-mono mb-4 border border-primary/20">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            AES-256 ENCRYPTION STANDARD
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-foreground">
            Secure your digital <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-500">life with confidence</span>
          </h1>
          
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Client-side encryption means we never see your data. Your secrets are encrypted before they ever leave your device.
          </p>

          <div className="pt-8">
            <Button 
              size="lg" 
              onClick={handleLogin}
              className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8 py-6 shadow-[0_0_30px_rgba(16,185,129,0.3)] hover:shadow-[0_0_50px_rgba(16,185,129,0.5)] transition-all duration-300"
            >
              Access Vault
            </Button>
          </div>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl w-full mt-24">
          <FeatureCard 
            icon={<Lock className="w-6 h-6 text-primary" />}
            title="Zero Knowledge"
            description="Your master password never leaves your browser. Only you can unlock your vault."
          />
          <FeatureCard 
            icon={<FileKey className="w-6 h-6 text-blue-400" />}
            title="AES-256 Encryption"
            description="Military-grade encryption standard used by governments and banks worldwide."
          />
          <FeatureCard 
            icon={<Server className="w-6 h-6 text-purple-400" />}
            title="Secure Cloud"
            description="Encrypted blobs are stored securely in the cloud, accessible from anywhere."
          />
        </div>
      </main>

      {/* Footer */}
      <footer className="py-8 border-t border-border/40 text-center text-sm text-muted-foreground relative z-10">
        <p>&copy; {new Date().getFullYear()} DataVault Inc. Secure Storage Solutions.</p>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="p-6 rounded-2xl bg-card/50 border border-border/50 hover:border-primary/30 hover:bg-card/80 transition-all duration-300 text-left"
    >
      <div className="p-3 rounded-lg bg-background w-fit mb-4 shadow-sm">
        {icon}
      </div>
      <h3 className="text-lg font-semibold mb-2 text-foreground">{title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
    </motion.div>
  );
}
