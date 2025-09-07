import React, { useState } from 'react';
import { Upload, Loader2, AlertCircle, CheckCircle } from 'lucide-react';
import WalletConnect from './WalletConnect';
import NFTSnippetGenerator from './NFTSnippetGenerator';
import { quickMintNFTFromFile } from '../utils/api';
import { saveOperation, updateOperation, OperationType, OperationStatus } from '../utils/operations';

interface MintResult {
  success: boolean;
  transactionHash?: string;
  tokenId?: string;
  ipfsUrl?: string;
  error?: string;
  network?: string;
  contractAddress?: string;
}

const NFTMinter: React.FC = () => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [blockchain, setBlockchain] = useState('goerli');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<MintResult | null>(null);
  const [walletAddress, setWalletAddress] = useState<string | null>(null);

  const blockchains = [
    { value: 'ethereum', label: 'Ethereum Mainnet' },
    { value: 'goerli', label: 'Ethereum Goerli' },
    { value: 'polygon', label: 'Polygon Mainnet' },
    { value: 'mumbai', label: 'Polygon Mumbai' },
    { value: 'avalanche', label: 'Avalanche Mainnet' },
    { value: 'fuji', label: 'Avalanche Fuji' },
    { value: 'bsc', label: 'Binance Smart Chain' },
    { value: 'bsc-testnet', label: 'BSC Testnet' }
  ];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);

      const reader = new FileReader();
      reader.onload = (event) => {
        setPreview(event.target?.result as string);
      };
      reader.readAsDataURL(selectedFile);
      setError(null);
    }
  };

  const handleWalletConnect = (address: string | null) => {
    setWalletAddress(address);
    if (!address) {
      setError('Wallet disconnected');
    } else {
      setError(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!walletAddress) {
      setError('Please connect your wallet first');
      return;
    }

    if (!file) {
      setError('Please select an image file');
      return;
    }

    setIsLoading(true);
    setError(null);
    setResult(null);

    const operation = saveOperation({
      type: OperationType.NFT_MINT,
      status: OperationStatus.PENDING,
      data: {
        name,
        description,
        blockchain,
        recipientAddress: walletAddress,
        fileName: file.name
      }
    });

    try {
      const mintResponse = await quickMintNFTFromFile({
        chain: blockchain,
        recipientAddress: walletAddress,
        file,
        name,
        description,
        quantity: 1,
        contractType: 'nft721'
      });

      if (!mintResponse.success) {
        updateOperation(operation.id, {
          status: OperationStatus.FAILED,
          error: mintResponse.error || 'Failed to mint NFT'
        });
        throw new Error(mintResponse.error || 'Failed to mint NFT');
      }

      const ipfsUrl = mintResponse.metadata_url || '';

      updateOperation(operation.id, {
        status: OperationStatus.COMPLETED,
        data: {
          ...operation.data,
          transactionHash: mintResponse.transaction_hash,
          tokenId: mintResponse.token_id,
          ipfsUrl,
          contractAddress: mintResponse.contract_address
        }
      });

      setResult({
        success: true,
        transactionHash: mintResponse.transaction_hash,
        tokenId: mintResponse.token_id,
        ipfsUrl,
        network: blockchain,
        contractAddress: mintResponse.contract_address
      });
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || err.message || 'Failed to mint NFT';
      updateOperation(operation.id, { status: OperationStatus.FAILED, error: errorMessage });
      setError(errorMessage);
      setResult({ success: false, error: errorMessage });
    } finally {
      setIsLoading(false);
    }
  };

  const getExplorerUrl = (hash: string, network: string) => {
    const explorers: Record<string, string> = {
      ethereum: `https://etherscan.io/tx/${hash}`,
      goerli: `https://goerli.etherscan.io/tx/${hash}`,
      polygon: `https://polygonscan.com/tx/${hash}`,
      mumbai: `https://mumbai.polygonscan.com/tx/${hash}`,
      avalanche: `https://snowtrace.io/tx/${hash}`,
      fuji: `https://testnet.snowtrace.io/tx/${hash}`,
      bsc: `https://bscscan.com/tx/${hash}`,
      'bsc-testnet': `https://testnet.bscscan.com/tx/${hash}`
    };
    return explorers[network] || '#';
  };

  return (
    <section className="relative z-10 px-6 mb-16">
      <div className="max-w-2xl mx-auto">
        <div className="glass-card p-8">
          <h2 className="font-orbitron font-bold text-2xl text-white mb-4 text-center">Mint NFT</h2>

          <WalletConnect onConnect={handleWalletConnect} />

          {!result ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* NFT Name */}
              <div>
                <label className="block text-sm font-mono text-gray-300 mb-2">NFT Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="My Awesome NFT"
                  className="w-full input-field"
                  required
                />
              </div>

              {/* NFT Description */}
              <div>
                <label className="block text-sm font-mono text-gray-300 mb-2">Description</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe your NFT..."
                  className="w-full input-field min-h-[100px]"
                  required
                />
              </div>

              {/* Image Upload */}
              <div>
                <label className="block text-sm font-mono text-gray-300 mb-2">NFT Image</label>
                <div className="relative border-2 border-dashed border-gray-600 rounded-xl p-4 text-center">
                  {preview ? (
                    <img src={preview} alt="NFT Preview" className="max-h-[200px] mx-auto rounded-lg mb-4" />
                  ) : (
                    <div className="py-8">
                      <Upload className="w-12 h-12 text-gray-500 mx-auto mb-2" />
                      <p className="text-gray-400">Click to upload or drag and drop</p>
                      <p className="text-gray-500 text-sm">PNG, JPG, GIF (max 10MB)</p>
                    </div>
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    required
                  />
                </div>
              </div>

              {/* Blockchain Selection */}
              <div>
                <label className="block text-sm font-mono text-gray-300 mb-2">Blockchain Network</label>
                <select
                  value={blockchain}
                  onChange={(e) => setBlockchain(e.target.value)}
                  className="w-full input-field cursor-pointer"
                >
                  {blockchains.map((chain) => (
                    <option key={chain.value} value={chain.value}>
                      {chain.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Error */}
              {error && (
                <div className="flex items-center space-x-2 p-4 bg-red-500/10 border border-red-500/30 rounded-xl">
                  <AlertCircle className="w-5 h-5 text-red-400" />
                  <span className="text-red-400 font-mono text-sm">{error}</span>
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={isLoading || !name || !description || !file || !walletAddress}
                className="w-full btn-primary flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Minting NFT...</span>
                  </>
                ) : (
                  <>
                    <Upload className="w-5 h-5" />
                    <span>Mint NFT</span>
                  </>
                )}
              </button>
            </form>
          ) : (
            <div className="mt-6">
              {result.success ? (
                <div className="text-center">
                  <CheckCircle className="w-16 h-16 text-neon-green mx-auto mb-4 animate-bounce" />
                  <h3 className="font-orbitron font-bold text-xl text-white mb-2">NFT Minted Successfully!</h3>

                  <div className="space-y-4 mt-6">
                    {preview && (
                      <div className="bg-gray-900/50 rounded-xl p-4 flex justify-center">
                        <img src={preview} alt="Minted NFT" className="max-h-[200px] rounded-lg" />
                      </div>
                    )}

                    {/* Transaction Hash */}
                    {result.transactionHash && (
                      <div className="bg-gray-900/50 rounded-xl p-4">
                        <label className="block text-sm font-mono text-gray-300 mb-2">Transaction Hash</label>
                        <div className="bg-black/30 rounded-lg p-3">
                          <code className="text-neon-green font-mono text-sm break-all">
                            {result.transactionHash}
                          </code>
                        </div>
                        <div className="mt-2 text-right">
                          <a
                            href={getExplorerUrl(result.transactionHash, result.network!)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-400 hover:text-blue-300 text-sm font-mono"
                          >
                            View on Explorer
                          </a>
                        </div>
                      </div>
                    )}

                    {/* IPFS URL */}
                    {result.ipfsUrl && (
                      <div className="bg-gray-900/50 rounded-xl p-4">
                        <label className="block text-sm font-mono text-gray-300 mb-2">IPFS URL</label>
                        <div className="bg-black/30 rounded-lg p-3">
                          <code className="text-white font-mono text-sm break-all">{result.ipfsUrl}</code>
                        </div>
                        <div className="mt-2 text-right">
                          <a
                            href={result.ipfsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-400 hover:text-blue-300 text-sm font-mono"
                          >
                            View on IPFS
                          </a>
                        </div>
                      </div>
                    )}

                    {/* Network & Token ID */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-gray-900/50 rounded-xl p-4">
                        <label className="block text-sm font-mono text-gray-300 mb-1">Network</label>
                        <p className="text-neon-green font-mono">{result.network}</p>
                      </div>
                      {result.tokenId && (
                        <div className="bg-gray-900/50 rounded-xl p-4">
                          <label className="block text-sm font-mono text-gray-300 mb-1">Token ID</label>
                          <p className="text-white font-mono">{result.tokenId}</p>
                        </div>
                      )}
                    </div>

                    {/* Contract Address */}
                    {result.contractAddress && (
                      <div className="bg-gray-900/50 rounded-xl p-4">
                        <label className="block text-sm font-mono text-gray-300 mb-2">Contract Address</label>
                        <div className="bg-black/30 rounded-lg p-3">
                          <code className="text-white font-mono text-sm break-all">{result.contractAddress}</code>
                        </div>
                      </div>
                    )}
                  </div>

                  <button
                    onClick={() => {
                      setResult(null);
                      setFile(null);
                      setPreview(null);
                      setName('');
                      setDescription('');
                    }}
                    className="mt-6 btn-secondary"
                  >
                    Mint Another NFT
                  </button>

                  <NFTSnippetGenerator
                    transactionHash={result.transactionHash!}
                    tokenId={result.tokenId}
                    ipfsUrl={result.ipfsUrl}
                    network={blockchain}
                  />
                </div>
              ) : (
                <div className="text-center">
                  <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
                  <h3 className="font-orbitron font-bold text-xl text-white mb-2">NFT Minting Failed</h3>
                  <p className="text-red-400 font-mono text-sm mb-6">{result.error}</p>
                  <button onClick={() => setResult(null)} className="btn-secondary">
                    Try Again
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default NFTMinter;
