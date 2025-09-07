import React from 'react';
import { Hexagon, Zap } from 'lucide-react';

interface HeaderProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
}

const Header: React.FC<HeaderProps> = ({ darkMode, toggleDarkMode }) => {
  return (
    <header className="relative z-10 w-full px-6 py-4">
      <nav className="flex items-center justify-between max-w-7xl mx-auto">
        {/* Logo */}
        <div className="flex items-center space-x-3">
          <div className="relative">
            <Hexagon className="w-8 h-8 text-neon-green animate-pulse-slow" />
            <div className="absolute inset-0 w-8 h-8">
              <Zap className="w-4 h-4 text-white absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
            </div>
          </div>
          <span className="font-orbitron font-bold text-xl text-white tracking-wider">
            Block<span className="neon-text">Plug</span>
          </span>
        </div>

        {/* Dark mode toggle */}
        <button
          onClick={toggleDarkMode}
          className="glass-card p-2 hover:bg-white/10 transition-all duration-300 group"
        >
          <div className="w-5 h-5 rounded-full bg-neon-green group-hover:animate-glow transition-all duration-300" />
        </button>
      </nav>
    </header>
  );
};

export default Header;