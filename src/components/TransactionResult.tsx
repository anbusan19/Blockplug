import React from 'react';
import { CheckCircle, Copy, ExternalLink } from 'lucide-react';
import { TransferRequest, TransferResponse } from '../utils/api';

interface TransactionResultProps {
  data: TransferResponse & TransferRequest;
}

const TransactionResult: React.FC<TransactionResultProps> = ({ data }) => {
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const getExplorerUrl = (hash: string, network: string) => {
    const explorers: Record<string, string> = {
      'Goerli': `https://goerli.etherscan.io/tx/${hash}`,
      'Polygon Mumbai': `https://mumbai.polygonscan.com/tx/${hash}`,
      'BDAG testnet': `https://blockdag-explorer.com/tx/${hash}` // Placeholder
    };
    return explorers[network] || '#';
  };

  return (
    <section className="relative z-10 px-6 mb-16">
      <div className="max-w-2xl mx-auto">
        <div className="glass-card p-8 neon-border animate-glow">
          <div className="text-center mb-6">
            <CheckCircle className="w-16 h-16 text-neon-green mx-auto mb-4 animate-bounce" />
            <h3 className="font-orbitron font-bold text-2xl text-white mb-2">
              Transfer Successful!
            </h3>
            <p className="font-mono text-gray-400">
              Your transaction has been broadcasted to {data.network}
            </p>
          </div>

          {/* Transaction Details */}
          <div className="space-y-4">
            <div className="bg-gray-900/50 rounded-xl p-4">
              <label className="block text-sm font-mono text-gray-300 mb-2">
                Transaction Hash
              </label>
              <div className="flex items-center justify-between bg-black/30 rounded-lg p-3">
                <code className="text-neon-green font-mono text-sm break-all flex-1 mr-3">
                  {data.transactionHash}
                </code>
                <div className="flex space-x-2">
                  <button
                    onClick={() => copyToClipboard(data.transactionHash!)}
                    className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                    title="Copy hash"
                  >
                    <Copy className="w-4 h-4 text-gray-400" />
                  </button>
                  <a
                    href={getExplorerUrl(data.transactionHash!, data.network!)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                    title="View on explorer"
                  >
                    <ExternalLink className="w-4 h-4 text-gray-400" />
                  </a>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-gray-900/50 rounded-xl p-4">
                <label className="block text-sm font-mono text-gray-300 mb-1">
                  Amount
                </label>
                <p className="text-white font-mono">{data.amount} ETH</p>
              </div>
              
              <div className="bg-gray-900/50 rounded-xl p-4">
                <label className="block text-sm font-mono text-gray-300 mb-1">
                  Network
                </label>
                <p className="text-neon-green font-mono">{data.network}</p>
              </div>
              
              <div className="bg-gray-900/50 rounded-xl p-4">
                <label className="block text-sm font-mono text-gray-300 mb-1">
                  Status
                </label>
                <p className="text-neon-green font-mono">Confirmed</p>
              </div>
            </div>

            <div className="bg-gray-900/50 rounded-xl p-4">
              <label className="block text-sm font-mono text-gray-300 mb-2">
                Recipient
              </label>
              <code className="text-white font-mono text-sm break-all">
                {data.recipientAddress}
              </code>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TransactionResult;