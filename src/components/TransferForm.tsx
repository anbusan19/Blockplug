import React, { useState } from 'react';
import { Send, Loader2, AlertCircle } from 'lucide-react';
import { transferTokens, TransferRequest, TransferResponse } from '../utils/api';
import WalletConnect from './WalletConnect';

interface TransferFormProps {
  onTransferSuccess: (data: TransferResponse & TransferRequest) => void;
}

const TransferForm: React.FC<TransferFormProps> = ({ onTransferSuccess }) => {
  const [formData, setFormData] = useState<TransferRequest>({
    recipientAddress: '',
    amount: '',
    blockchain: 'Goerli'
  });

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [walletAddress, setWalletAddress] = useState<string | null>(null);

  const blockchains = [
    { value: 'Goerli', label: 'Ethereum Goerli' },
    { value: 'Polygon Mumbai', label: 'Polygon Mumbai' },
    { value: 'BDAG testnet', label: 'BlockDAG Testnet' }
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!walletAddress) {
      setError('Please connect your wallet first');
      return;
    }

    if (!/^0x[a-fA-F0-9]{40}$/.test(formData.recipientAddress)) {
      setError('Invalid recipient address');
      return;
    }

    setError(null);
    setIsLoading(true);

    try {
      const result = await transferTokens({
        ...formData,
        senderAddress: walletAddress
      });

      if (result.success && result.transactionHash) {
        onTransferSuccess({ ...result, ...formData });
        setFormData({
          recipientAddress: '',
          amount: '',
          blockchain: 'Goerli'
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

  const handleInputChange = (field: keyof TransferRequest, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setError(null);
  };

  const handleWalletConnect = (address: string | null) => {
    setWalletAddress(address);
    if (!address) {
      setError('Wallet disconnected');
    } else {
      setError(null);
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

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Recipient Address */}
            <div>
              <label className="block text-sm font-mono text-gray-300 mb-2">
                Recipient Wallet Address
              </label>
              <input
                type="text"
                value={formData.recipientAddress}
                onChange={(e) => handleInputChange('recipientAddress', e.target.value)}
                placeholder="0x742d35Cc6634C0532925a3b8D..."
                className="w-full input-field"
                disabled={!walletAddress}
                required
              />
            </div>

            {/* Token Amount */}
            <div>
              <label className="block text-sm font-mono text-gray-300 mb-2">
                Token Amount
              </label>
              <input
                type="number"
                step="0.000001"
                min="0"
                value={formData.amount}
                onChange={(e) => handleInputChange('amount', e.target.value)}
                placeholder="0.1"
                className="w-full input-field"
                disabled={!walletAddress}
                required
              />
            </div>

            {/* Blockchain Selection */}
            <div>
              <label className="block text-sm font-mono text-gray-300 mb-2">
                Blockchain Network
              </label>
              <select
                value={formData.blockchain}
                onChange={(e) => handleInputChange('blockchain', e.target.value)}
                className="w-full input-field cursor-pointer"
                disabled={!walletAddress}
              >
                {blockchains.map(chain => (
                  <option key={chain.value} value={chain.value}>
                    {chain.label}
                  </option>
                ))}
              </select>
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
              disabled={isLoading || !formData.recipientAddress || !formData.amount || !walletAddress}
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
        </div>
      </div>
    </section>
  );
};

export default TransferForm;
