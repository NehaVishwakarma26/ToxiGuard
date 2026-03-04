import { Shield, Menu, X } from "lucide-react";
import { Button } from "./ui/button";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

interface HeaderProps {
  onNavigate: (view: 'landing' | 'dashboard' | 'extension') => void;
  currentView: string;
  isDark: boolean;
  onToggleDark: () => void;
}

export function Header({ onNavigate, currentView, isDark, onToggleDark }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate('landing')}>
          <div className="bg-blue-600 p-2 rounded-lg">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-semibold">ToxiGuard</span>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6">
          <button 
            onClick={() => onNavigate('landing')}
            className={`transition-colors ${currentView === 'landing' ? 'text-blue-600' : 'text-muted-foreground hover:text-foreground'}`}
          >
            Home
          </button>
          <button 
            onClick={() => onNavigate('dashboard')}
            className={`transition-colors ${currentView === 'dashboard' ? 'text-blue-600' : 'text-muted-foreground hover:text-foreground'}`}
          >
            Dashboard
          </button>
          <button 
            onClick={() => onNavigate('extension')}
            className={`transition-colors ${currentView === 'extension' ? 'text-blue-600' : 'text-muted-foreground hover:text-foreground'}`}
          >
            Extension
          </button>
        </div>

        <div className="hidden md:flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={onToggleDark}>
            {isDark ? '☀️' : '🌙'}
          </Button>
          <Button variant="outline" size="sm">Log In</Button>
          <Button size="sm" className="bg-blue-600 hover:bg-blue-700">Sign Up</Button>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-border bg-background"
          >
            <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
              <button onClick={() => { onNavigate('landing'); setMobileMenuOpen(false); }} className="text-left">Home</button>
              <button onClick={() => { onNavigate('dashboard'); setMobileMenuOpen(false); }} className="text-left">Dashboard</button>
              <button onClick={() => { onNavigate('extension'); setMobileMenuOpen(false); }} className="text-left">Extension</button>
              <Button variant="ghost" size="sm" onClick={onToggleDark} className="w-full">
                {isDark ? 'Light Mode' : 'Dark Mode'}
              </Button>
              <Button variant="outline" size="sm" className="w-full">Log In</Button>
              <Button size="sm" className="w-full bg-blue-600 hover:bg-blue-700">Sign Up</Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
