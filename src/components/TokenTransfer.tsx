import React, { useState } from 'react';
import { Send, Loader2, AlertCircle, ArrowRightLeft } from 'lucide-react';
import { transferNFT, crossChainSendNFT, TransferResponse } from '../utils/api';
import WalletConnect from './WalletConnect';

interface TokenTransferProps {
  onTransferSuccess: (data: TransferResponse) => void;
}

const TokenTransfer: React.FC<TokenTransferProps> = ({ onTransferSuccess }) => {
  const [transferType, setTransferType] = useState<'standard' | 'cross-chain'>('standard');

  // Standard transfer form state
  const [standardFormData, setStandardFormData] = useState({
    chain: 'goerli',
    contractAddress: '',
    tokenId: '',
    toAddress: ''
  });

  // Cross-chain transfer form state
  const [crossChainFormData, setCrossChainFormData] = useState({
    sourceChain: 'goerli',
    destinationChain: 'mumbai',
    contractAddress: '',
    tokenId: '',
    toAddress: ''
  });

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [walletConnected, setWalletConnected] = useState(false);
  const [walletAddress, setWalletAddress] = useState('');

  const chains = [
    { value: 'ethereum', label: 'Ethereum Mainnet' },
    { value: 'goerli', label: 'Ethereum Goerli' },
    { value: 'polygon', label: 'Polygon Mainnet' },
    { value: 'mumbai', label: 'Polygon Mumbai' },
    { value: 'avalanche', label: 'Avalanche C-Chain' },
    { value: 'fuji', label: 'Avalanche Fuji' },
    { value: 'bsc', label: 'Binance Smart Chain' },
    { value: 'bsc-testnet', label: 'BSC Testnet' }
  ];

  const handleStandardSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!walletConnected) {
      setError('Please connect your wallet first');
      return;
    }

    setError(null);
    setIsLoading(true);

    try {
      const result = await transferNFT({
        chain: standardFormData.chain,
        contractAddress: standardFormData.contractAddress,
        tokenId: standardFormData.tokenId,
        fromAddress: walletAddress,
        toAddress: standardFormData.toAddress
      });

      if (result.success) {
        onTransferSuccess(result);
        // Reset form
        setStandardFormData({
          chain: 'goerli',
          contractAddress: '',
          tokenId: '',
          toAddress: ''
        });
      } else {
        setError(result.error || 'Transfer failed');
      }
    } catch {
      setError('Network error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCrossChainSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!walletConnected) {
      setError('Please connect your wallet first');
      return;
    }

    setError(null);
    setIsLoading(true);

    try {
      const result = await crossChainSendNFT({
        sourceChain: crossChainFormData.sourceChain,
        destinationChain: crossChainFormData.destinationChain,
        contractAddress: crossChainFormData.contractAddress,
        tokenId: crossChainFormData.tokenId,
        recipientAddress: crossChainFormData.toAddress
      });

      if (result.success) {
        onTransferSuccess(result);
        // Reset form
        setCrossChainFormData({
          sourceChain: 'goerli',
          destinationChain: 'mumbai',
          contractAddress: '',
          tokenId: '',
          toAddress: ''
        });
      } else {
        setError(result.error || 'Cross-chain transfer failed');
      }
    } catch {
      setError('Network error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  const handleStandardInputChange = (field: string, value: string) => {
    setStandardFormData(prev => ({ ...prev, [field]: value }));
    setError(null);
  };

  const handleCrossChainInputChange = (field: string, value: string) => {
    setCrossChainFormData(prev => ({ ...prev, [field]: value }));
    setError(null);
  };

const handleWalletConnect = (address: string | null) => {
  if (address) {
    setWalletConnected(true);
    setWalletAddress(address);
    setError(null);
  } else {
    setWalletConnected(false);
    setWalletAddress('');
  }
};


  return (
    <section className="relative z-10 px-6 mb-16">
      <div className="max-w-2xl mx-auto">
        <div className="glass-card p-8">
          <h2 className="font-orbitron font-bold text-2xl text-white mb-4 text-center">
            Token Transfer
          </h2>

          <WalletConnect onConnect={handleWalletConnect} />

          {/* Transfer Type Selection */}
          <div className="flex justify-center space-x-4 mb-6 mt-4">
            <button
              type="button"
              onClick={() => setTransferType('standard')}
              className={`px-4 py-2 rounded-lg font-mono text-sm ${transferType === 'standard' ? 'bg-neon-green text-black' : 'bg-gray-800 text-gray-300'}`}
            >
              Standard Transfer
            </button>
            <button
              type="button"
              onClick={() => setTransferType('cross-chain')}
              className={`px-4 py-2 rounded-lg font-mono text-sm ${transferType === 'cross-chain' ? 'bg-neon-green text-black' : 'bg-gray-800 text-gray-300'}`}
            >
              Cross-Chain Transfer
            </button>
          </div>

          {/* Standard Transfer Form */}
          {transferType === 'standard' ? (
            <form onSubmit={handleStandardSubmit} className="space-y-6">
              {/* Chain Selection */}
              <div>
                <label className="block text-sm font-mono text-gray-300 mb-2">
                  Blockchain Network
                </label>
                <select
                  value={standardFormData.chain}
                  onChange={(e) => handleStandardInputChange('chain', e.target.value)}
                  className="w-full input-field cursor-pointer"
                >
                  {chains.map(chain => (
                    <option key={chain.value} value={chain.value}>
                      {chain.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Contract Address */}
              <div>
                <label className="block text-sm font-mono text-gray-300 mb-2">
                  NFT Contract Address
                </label>
                <input
                  type="text"
                  value={standardFormData.contractAddress}
                  onChange={(e) => handleStandardInputChange('contractAddress', e.target.value)}
                  placeholder="0x742d35Cc6634C0532925a3b8D..."
                  className="w-full input-field"
                  required
                />
              </div>

              {/* Token ID */}
              <div>
                <label className="block text-sm font-mono text-gray-300 mb-2">
                  Token ID
                </label>
                <input
                  type="text"
                  value={standardFormData.tokenId}
                  onChange={(e) => handleStandardInputChange('tokenId', e.target.value)}
                  placeholder="1"
                  className="w-full input-field"
                  required
                />
              </div>

              {/* Recipient Address */}
              <div>
                <label className="block text-sm font-mono text-gray-300 mb-2">
                  Recipient Wallet Address
                </label>
                <input
                  type="text"
                  value={standardFormData.toAddress}
                  onChange={(e) => handleStandardInputChange('toAddress', e.target.value)}
                  placeholder="0x742d35Cc6634C0532925a3b8D..."
                  className="w-full input-field"
                  required
                />
              </div>

              {/* Error Display */}
              {error && (
                <div className="flex items-center space-x-2 p-4 bg-red-500/10 border border-red-500/30 rounded-xl">
                  <AlertCircle className="w-5 h-5 text-red-400" />
                  <span className="text-red-400 font-mono text-sm">{error}</span>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full btn-primary flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Processing Transfer...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    <span>Execute Transfer</span>
                  </>
                )}
              </button>
            </form>
          ) : (
            /* Cross-Chain Transfer Form */
            <form onSubmit={handleCrossChainSubmit} className="space-y-6">
              {/* Source Chain Selection */}
              <div>
                <label className="block text-sm font-mono text-gray-300 mb-2">
                  Source Blockchain
                </label>
                <select
                  value={crossChainFormData.sourceChain}
                  onChange={(e) => handleCrossChainInputChange('sourceChain', e.target.value)}
                  className="w-full input-field cursor-pointer"
                >
                  {chains.map(chain => (
                    <option key={chain.value} value={chain.value}>
                      {chain.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Destination Chain Selection */}
              <div>
                <label className="block text-sm font-mono text-gray-300 mb-2">
                  Destination Blockchain
                </label>
                <select
                  value={crossChainFormData.destinationChain}
                  onChange={(e) => handleCrossChainInputChange('destinationChain', e.target.value)}
                  className="w-full input-field cursor-pointer"
                >
                  {chains.map(chain => (
                    <option key={chain.value} value={chain.value}>
                      {chain.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Contract Address */}
              <div>
                <label className="block text-sm font-mono text-gray-300 mb-2">
                  NFT Contract Address
                </label>
                <input
                  type="text"
                  value={crossChainFormData.contractAddress}
                  onChange={(e) => handleCrossChainInputChange('contractAddress', e.target.value)}
                  placeholder="0x742d35Cc6634C0532925a3b8D..."
                  className="w-full input-field"
                  required
                />
              </div>

              {/* Token ID */}
              <div>
                <label className="block text-sm font-mono text-gray-300 mb-2">
                  Token ID
                </label>
                <input
                  type="text"
                  value={crossChainFormData.tokenId}
                  onChange={(e) => handleCrossChainInputChange('tokenId', e.target.value)}
                  placeholder="1"
                  className="w-full input-field"
                  required
                />
              </div>

              {/* Recipient Address */}
              <div>
                <label className="block text-sm font-mono text-gray-300 mb-2">
                  Recipient Wallet Address
                </label>
                <input
                  type="text"
                  value={crossChainFormData.toAddress}
                  onChange={(e) => handleCrossChainInputChange('toAddress', e.target.value)}
                  placeholder="0x742d35Cc6634C0532925a3b8D..."
                  className="w-full input-field"
                  required
                />
              </div>

              {/* Error Display */}
              {error && (
                <div className="flex items-center space-x-2 p-4 bg-red-500/10 border border-red-500/30 rounded-xl">
                  <AlertCircle className="w-5 h-5 text-red-400" />
                  <span className="text-red-400 font-mono text-sm">{error}</span>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full btn-primary flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Processing Cross-Chain Transfer...</span>
                  </>
                ) : (
                  <>
                    <ArrowRightLeft className="w-5 h-5" />
                    <span>Execute Cross-Chain Transfer</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default TokenTransfer;
