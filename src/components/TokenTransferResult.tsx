import React from 'react';
import { CheckCircle, Copy, ExternalLink, AlertCircle } from 'lucide-react';
import { TransferResponse } from '../utils/api';

interface TokenTransferResultProps {
  data: TransferResponse & {
    contract_address?: string;
    token_id?: string;
    from_address?: string;
    to_address?: string;
    chain?: string;
    source_chain?: string;
    destination_chain?: string;
    transactionHash?: string;
  };
}

const TokenTransferResult: React.FC<TokenTransferResultProps> = ({ data }) => {
  const copyToClipboard = (text?: string) => {
    if (text) navigator.clipboard.writeText(text);
  };

  const getExplorerUrl = (hash?: string, chain?: string) => {
    if (!hash || !chain) return '#';

    const explorers: Record<string, string> = {
      ethereum: `https://etherscan.io/tx/${hash}`,
      goerli: `https://goerli.etherscan.io/tx/${hash}`,
      polygon: `https://polygonscan.com/tx/${hash}`,
      mumbai: `https://mumbai.polygonscan.com/tx/${hash}`,
      avalanche: `https://snowtrace.io/tx/${hash}`,
      fuji: `https://testnet.snowtrace.io/tx/${hash}`,
      bsc: `https://bscscan.com/tx/${hash}`,
      'bsc-testnet': `https://testnet.bscscan.com/tx/${hash}`,
    };

    return explorers[chain] || '#';
  };

  // Type guards
  const isCrossChain = (d: TokenTransferResultProps['data']): boolean =>
    !!d.source_chain && !!d.destination_chain;

  const isStandard = (d: TokenTransferResultProps['data']): boolean =>
    !!d.chain && !!d.from_address && !!d.to_address;

  return (
    <section className="relative z-10 px-6 mb-16">
      <div className="max-w-2xl mx-auto">
        <div className="glass-card p-8 neon-border animate-glow">
          <div className="text-center mb-6">
            <CheckCircle className="w-16 h-16 text-neon-green mx-auto mb-4 animate-bounce" />
            <h3 className="font-orbitron font-bold text-2xl text-white mb-2">
              {isCrossChain(data)
                ? 'Cross-Chain Transfer Initiated!'
                : 'Token Transfer Successful!'}
            </h3>
            <p className="font-mono text-gray-400">
              {isCrossChain(data)
                ? `Your NFT is being transferred from ${data.source_chain} to ${data.destination_chain}`
                : `Your NFT has been transferred on ${data.chain}`}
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
                    onClick={() => copyToClipboard(data.transactionHash)}
                    className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                    title="Copy hash"
                  >
                    <Copy className="w-4 h-4 text-gray-400" />
                  </button>
                  <a
                    href={getExplorerUrl(
                      data.transactionHash,
                      isCrossChain(data)
                        ? data.source_chain
                        : isStandard(data)
                        ? data.chain
                        : undefined
                    )}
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

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {isCrossChain(data) ? (
                <>
                  <div className="bg-gray-900/50 rounded-xl p-4">
                    <label className="block text-sm font-mono text-gray-300 mb-1">
                      Source Chain
                    </label>
                    <p className="text-neon-green font-mono">{data.source_chain}</p>
                  </div>

                  <div className="bg-gray-900/50 rounded-xl p-4">
                    <label className="block text-sm font-mono text-gray-300 mb-1">
                      Destination Chain
                    </label>
                    <p className="text-neon-green font-mono">{data.destination_chain}</p>
                  </div>
                </>
              ) : (
                isStandard(data) && (
                  <>
                    <div className="bg-gray-900/50 rounded-xl p-4">
                      <label className="block text-sm font-mono text-gray-300 mb-1">
                        Chain
                      </label>
                      <p className="text-neon-green font-mono">{data.chain}</p>
                    </div>

                    <div className="bg-gray-900/50 rounded-xl p-4">
                      <label className="block text-sm font-mono text-gray-300 mb-1">
                        Status
                      </label>
                      <p className="text-neon-green font-mono">Confirmed</p>
                    </div>
                  </>
                )
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-gray-900/50 rounded-xl p-4">
                <label className="block text-sm font-mono text-gray-300 mb-2">
                  Contract Address
                </label>
                <code className="text-white font-mono text-sm break-all">
                  {data.contract_address}
                </code>
              </div>

              <div className="bg-gray-900/50 rounded-xl p-4">
                <label className="block text-sm font-mono text-gray-300 mb-2">
                  Token ID
                </label>
                <code className="text-white font-mono text-sm break-all">
                  {data.token_id}
                </code>
              </div>
            </div>

            {isStandard(data) && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-gray-900/50 rounded-xl p-4">
                  <label className="block text-sm font-mono text-gray-300 mb-2">
                    From Address
                  </label>
                  <code className="text-white font-mono text-sm break-all">
                    {data.from_address}
                  </code>
                </div>

                <div className="bg-gray-900/50 rounded-xl p-4">
                  <label className="block text-sm font-mono text-gray-300 mb-2">
                    To Address
                  </label>
                  <code className="text-white font-mono text-sm break-all">
                    {data.to_address}
                  </code>
                </div>
              </div>
            )}

            {isCrossChain(data) && (
              <div className="bg-gray-900/50 rounded-xl p-4 mt-4">
                <div className="flex items-center space-x-2 mb-2">
                  <AlertCircle className="w-5 h-5 text-yellow-400" />
                  <span className="text-yellow-400 font-mono text-sm">
                    Cross-Chain Transfer Note
                  </span>
                </div>
                <p className="text-gray-300 font-mono text-sm">
                  Cross-chain transfers may take several minutes to complete. The NFT will be
                  available on the destination chain once the transfer is finalized.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TokenTransferResult;
