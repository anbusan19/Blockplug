import React from 'react';
import { Github, Twitter, MessageCircle } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="relative z-10 border-t border-white/10 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <h3 className="font-orbitron font-bold text-xl text-white mb-4">
              Block<span className="neon-text">Plug</span>
            </h3>
            <p className="font-mono text-gray-400 text-sm leading-relaxed">
              Democratizing DeFi integration through no-code solutions. 
              Powered by Verbwire and BlockDAG ecosystems.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-orbitron font-bold text-white mb-4">Resources</h4>
            <ul className="space-y-2">
              <li><a href="#" className="font-mono text-gray-400 hover:text-neon-green transition-colors text-sm">Documentation</a></li>
              <li><a href="#" className="font-mono text-gray-400 hover:text-neon-green transition-colors text-sm">API Reference</a></li>
              <li><a href="#" className="font-mono text-gray-400 hover:text-neon-green transition-colors text-sm">Examples</a></li>
              <li><a href="#" className="font-mono text-gray-400 hover:text-neon-green transition-colors text-sm">Support</a></li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-orbitron font-bold text-white mb-4">Connect</h4>
            <div className="flex space-x-4">
              <a href="#" className="p-2 glass-card hover:neon-border transition-all duration-300 group">
                <Github className="w-5 h-5 text-gray-400 group-hover:text-neon-green" />
              </a>
              <a href="#" className="p-2 glass-card hover:neon-border transition-all duration-300 group">
                <Twitter className="w-5 h-5 text-gray-400 group-hover:text-neon-green" />
              </a>
              <a href="#" className="p-2 glass-card hover:neon-border transition-all duration-300 group">
                <MessageCircle className="w-5 h-5 text-gray-400 group-hover:text-neon-green" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-8 text-center">
          <p className="font-mono text-gray-400 text-sm">
            © 2024 BlockPlug. Built for the decentralized future.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;