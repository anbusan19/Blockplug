import React from 'react';
import { Code2, Layers3, Zap } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative z-10 text-center py-16 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Floating geometric elements */}
        <div className="absolute -top-10 -left-10 w-20 h-20 border border-neon-green/20 rotate-12 animate-float" />
        <div className="absolute -top-5 -right-5 w-12 h-12 bg-neon-green/10 rounded-full animate-pulse-slow" />
        
        {/* Main headline */}
        <h1 className="font-orbitron font-black text-5xl md:text-7xl text-white mb-6 tracking-tight">
          Plug into <span className="neon-text">DeFi</span>
        </h1>
        <p className="font-orbitron text-2xl md:text-3xl text-white/70 mb-4">
          No Code Required.
        </p>
        
        {/* Subtitle */}
        <p className="font-mono text-lg text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed">
          Embed blockchain features into your apps with simple code snippets. 
          Multi-chain token transfers, NFT minting, and DeFi integrations powered by 
          <span className="text-neon-green"> Verbwire</span> and 
          <span className="text-neon-green"> BlockDAG</span>.
        </p>

        {/* Feature highlights */}
        <div className="flex flex-wrap justify-center gap-6 mb-16">
          <div className="glass-card px-6 py-3 flex items-center space-x-2 hover:neon-border transition-all duration-300">
            <Code2 className="w-5 h-5 text-neon-green" />
            <span className="font-mono text-white">Copy & Paste</span>
          </div>
          <div className="glass-card px-6 py-3 flex items-center space-x-2 hover:neon-border transition-all duration-300">
            <Layers3 className="w-5 h-5 text-neon-green" />
            <span className="font-mono text-white">Multi-Chain</span>
          </div>
          <div className="glass-card px-6 py-3 flex items-center space-x-2 hover:neon-border transition-all duration-300">
            <Zap className="w-5 h-5 text-neon-green" />
            <span className="font-mono text-white">Instant Deploy</span>
          </div>
        </div>

        {/* Abstract blockchain illustration */}
        <div className="relative w-64 h-32 mx-auto mb-8">
          <div className="absolute inset-0 flex items-center justify-center">
            {/* Connected nodes */}
            <div className="w-4 h-4 bg-neon-green rounded-full animate-glow" />
            <div className="w-16 h-0.5 bg-gradient-to-r from-neon-green to-transparent mx-2" />
            <div className="w-3 h-3 bg-neon-green/60 rounded-full animate-pulse-slow" />
            <div className="w-16 h-0.5 bg-gradient-to-r from-neon-green/60 to-transparent mx-2" />
            <div className="w-4 h-4 bg-neon-green rounded-full animate-glow" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;