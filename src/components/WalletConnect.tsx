import React, { useState, useEffect } from 'react';
import { Wallet, AlertCircle, LogOut } from 'lucide-react';

declare global {
  interface Window {
    ethereum?: {
      isMetaMask?: boolean;
      selectedAddress?: string;
      request: (args: { method: string; params?: any[] }) => Promise<any>;
      on: (event: string, callback: (...args: any[]) => void) => void;
      removeListener: (event: string, callback: (...args: any[]) => void) => void;
    };
  }
}

interface WalletConnectProps {
  onConnect: (address: string | null) => void;
}

const WalletConnect: React.FC<WalletConnectProps> = ({ onConnect }) => {
  const [account, setAccount] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);

  useEffect(() => {
    if (window.ethereum) {
      const handleAccountsChanged = (accounts: string[]) => {
        if (accounts.length === 0) {
          setAccount(null);
          onConnect(null);
        } else {
          setAccount(accounts[0]);
          onConnect(accounts[0]);
        }
      };

      window.ethereum.on('accountsChanged', handleAccountsChanged);

      if (window.ethereum.selectedAddress) {
        setAccount(window.ethereum.selectedAddress);
        onConnect(window.ethereum.selectedAddress);
      }

      return () => {
        window.ethereum?.removeListener('accountsChanged', handleAccountsChanged);
      };
    }
  }, [onConnect]);

  const connectWallet = async () => {
    if (!window.ethereum) {
      setError('MetaMask is not installed. Please install MetaMask to continue.');
      return;
    }

    setIsConnecting(true);
    setError(null);

    try {
      const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
      setAccount(accounts[0]);
      onConnect(accounts[0]);
    } catch (err: any) {
      setError(err.message || 'Failed to connect wallet');
    } finally {
      setIsConnecting(false);
    }
  };

  const disconnectWallet = () => {
    setAccount(null);
    onConnect(null);
  };

  const formatAddress = (address: string) => {
    return `${address.substring(0, 6)}...${address.substring(address.length - 4)}`;
  };

  return (
    <div className="mb-6">
      {!account ? (
        <div className="flex flex-col items-center">
          <button
            onClick={connectWallet}
            disabled={isConnecting}
            className="btn-primary flex items-center space-x-2"
          >
            <Wallet className="w-5 h-5" />
            <span>{isConnecting ? 'Connecting...' : 'Connect Wallet'}</span>
          </button>
          {error && (
            <div className="mt-4 flex items-center space-x-2 p-4 bg-red-500/10 border border-red-500/30 rounded-xl">
              <AlertCircle className="w-5 h-5 text-red-400" />
              <span className="text-red-400 font-mono text-sm">{error}</span>
            </div>
          )}
        </div>
      ) : (
        <div className="flex flex-col items-center space-y-3">
          <div className="flex items-center space-x-2 p-3 bg-green-500/10 border border-green-500/30 rounded-xl">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
            <span className="text-green-400 font-mono text-sm">
              Connected: {formatAddress(account)}
            </span>
          </div>
          <button
            onClick={disconnectWallet}
            className="flex items-center space-x-2 px-4 py-2 bg-gray-700 text-white rounded-xl hover:bg-gray-600"
          >
            <LogOut className="w-5 h-5" />
            <span>Disconnect</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default WalletConnect;
