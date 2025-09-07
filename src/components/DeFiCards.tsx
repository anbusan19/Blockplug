import React from 'react';
import { TrendingUp, Repeat, PiggyBank, Layers, Lock, BarChart3 } from 'lucide-react';

const DeFiCards: React.FC = () => {
  const defiFeatures = [
    {
      icon: TrendingUp,
      title: 'Lending Snippet',
      description: 'Enable lending and borrowing protocols with auto-generated code snippets.',
      status: 'Coming Soon',
      color: 'text-blue-400',
      bgColor: 'bg-blue-500/10',
      borderColor: 'border-blue-500/30'
    },
    {
      icon: Repeat,
      title: 'DEX Swap Snippet',
      description: 'Integrate decentralized exchange swaps across multiple AMMs.',
      status: 'Coming Soon',
      color: 'text-purple-400',
      bgColor: 'bg-purple-500/10',
      borderColor: 'border-purple-500/30'
    },
    {
      icon: PiggyBank,
      title: 'Staking Snippet',
      description: 'Add staking functionality with rewards calculation and withdrawal.',
      status: 'Coming Soon',
      color: 'text-orange-400',
      bgColor: 'bg-orange-500/10',
      borderColor: 'border-orange-500/30'
    },
    {
      icon: Layers,
      title: 'Yield Farming',
      description: 'Deploy yield farming strategies across multiple DeFi protocols.',
      status: 'Coming Soon',
      color: 'text-green-400',
      bgColor: 'bg-green-500/10',
      borderColor: 'border-green-500/30'
    },
    {
      icon: Lock,
      title: 'Liquidity Pools',
      description: 'Create and manage liquidity pools with dynamic fee structures.',
      status: 'Coming Soon',
      color: 'text-red-400',
      bgColor: 'bg-red-500/10',
      borderColor: 'border-red-500/30'
    },
    {
      icon: BarChart3,
      title: 'Portfolio Analytics',
      description: 'Track DeFi positions and performance across multiple protocols.',
      status: 'Coming Soon',
      color: 'text-yellow-400',
      bgColor: 'bg-yellow-500/10',
      borderColor: 'border-yellow-500/30'
    }
  ];

  return (
    <section className="relative z-10 px-6 pb-16">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-orbitron font-bold text-3xl text-white mb-4">
            DeFi Integration <span className="neon-text">Roadmap</span>
          </h2>
          <p className="font-mono text-gray-400 max-w-2xl mx-auto">
            BlockPlug is expanding to cover the entire DeFi ecosystem. 
            Each integration comes with ready-to-use snippets and comprehensive documentation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {defiFeatures.map((feature, index) => (
            <div
              key={feature.title}
              className={`glass-card p-6 hover:scale-105 transition-all duration-300 border ${feature.borderColor} ${feature.bgColor} group`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-center justify-between mb-4">
                <feature.icon className={`w-8 h-8 ${feature.color} group-hover:animate-pulse`} />
                <span className="font-mono text-xs px-2 py-1 bg-white/10 text-gray-400 rounded-full">
                  {feature.status}
                </span>
              </div>
              
              <h3 className="font-orbitron font-bold text-lg text-white mb-3">
                {feature.title}
              </h3>
              
              <p className="font-mono text-sm text-gray-400 leading-relaxed">
                {feature.description}
              </p>
              
              <div className="mt-4 pt-4 border-t border-white/10">
                <div className={`text-xs font-mono ${feature.color} opacity-60`}>
                  Integration Target: Q2 2024
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <div className="glass-card p-8 max-w-2xl mx-auto neon-border">
            <h3 className="font-orbitron font-bold text-2xl text-white mb-4">
              Shape the Future of DeFi Integration
            </h3>
            <p className="font-mono text-gray-400 mb-6">
              Vote for the next DeFi feature to be integrated into BlockPlug. 
              Your feedback drives our development roadmap.
            </p>
            <button className="btn-primary">
              Join Beta Program
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DeFiCards;