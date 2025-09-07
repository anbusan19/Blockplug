import React, { useState } from 'react';
import { Code, Copy, Check } from 'lucide-react';

interface NFTSnippetGeneratorProps {
  transactionHash: string;
  tokenId?: string;
  ipfsUrl?: string;
  network: string;
}

const NFTSnippetGenerator: React.FC<NFTSnippetGeneratorProps> = ({ 
  transactionHash, 
  tokenId, 
  ipfsUrl, 
  network 
}) => {
  const [copied, setCopied] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState<'javascript' | 'python' | 'curl'>('javascript');

  // Ensure correct chain param is returned
  const getChainParam = (network: string) => {
    const chainMap: Record<string, string> = {
      ethereum: 'ethereum',
      goerli: 'goerli',
      polygon: 'polygon',
      mumbai: 'mumbai',
      avalanche: 'avalanche',
      fuji: 'fuji',
      bsc: 'bsc',
      'bsc-testnet': 'bsc-testnet',
    };
    return chainMap[network] || 'goerli';
  };

  const javascriptCode = `// NFT Minting with Verbwire API
// Install axios: npm install axios

import axios from 'axios';

const API_KEY = process.env.REACT_APP_VERBWIRE_API_KEY || 'YOUR_API_KEY';

async function quickMintNFTFromFile(file, recipientAddress) {
  const formData = new FormData();
  formData.append('filePath', file);
  formData.append('chain', '${getChainParam(network)}');
  formData.append('name', 'My Awesome NFT');
  formData.append('description', 'This is my first NFT minted with Verbwire');
  formData.append('recipientAddress', recipientAddress);

  const response = await axios.post(
    'https://api.verbwire.com/v1/nft/mint/quickMintFromFile',
    formData,
    { headers: { 'X-API-Key': API_KEY, 'Content-Type': 'multipart/form-data' } }
  );

  if (!response.data.success) throw new Error(response.data.error || 'Failed to mint NFT');

  return {
    transactionHash: response.data.transaction_hash, // Example: ${transactionHash}
    tokenId: response.data.tokenId, // Example: ${tokenId || 'token-id'}
    contractAddress: response.data.contractAddress,
    ipfsUrl: response.data.metadata_url // Example: ${ipfsUrl || 'https://ipfs.io/ipfs/your-hash'}
  };
}
`;

  const pythonCode = `# NFT Minting with Verbwire API
# Install: pip install requests

import requests, os

API_KEY = os.getenv('VERBWIRE_API_KEY', 'YOUR_API_KEY')

def quick_mint_nft_from_file(file_path, recipient_address):
    headers = { 'X-API-Key': API_KEY }
    with open(file_path, 'rb') as file:
        files = {'filePath': file}
        data = {
            'chain': '${getChainParam(network)}',
            'name': 'My Awesome NFT',
            'description': 'This is my first NFT minted with Verbwire',
            'recipientAddress': recipient_address
        }
        response = requests.post(
            'https://api.verbwire.com/v1/nft/mint/quickMintFromFile',
            headers=headers, files=files, data=data
        )
    data = response.json()
    if not data.get('success'): raise Exception(data.get('error', 'Failed to mint NFT'))
    return {
        'transaction_hash': data['transaction_hash'],  # Example: ${transactionHash}
        'token_id': data['tokenId'],  # Example: ${tokenId || 'token-id'}
        'contract_address': data['contractAddress'],
        'ipfs_url': data['metadata_url']  # Example: ${ipfsUrl || 'https://ipfs.io/ipfs/your-hash'}
    }
`;

  const curlCode = `# Quick mint NFT directly from file
curl --location --request POST 'https://api.verbwire.com/v1/nft/mint/quickMintFromFile' \\
--header 'X-API-Key: YOUR_API_KEY' \\
--form 'filePath=@"/path/to/your/file.png"' \\
--form 'chain=${getChainParam(network)}' \\
--form 'name="My Awesome NFT"' \\
--form 'description="This is my first NFT minted with Verbwire"' \\
--form 'recipientAddress="0xYourWalletAddress"'

# Response example:
# - transaction_hash: ${transactionHash}
# - tokenId: ${tokenId || 'token-id'}
# - contractAddress: 0xYourContractAddress
# - metadata_url: ${ipfsUrl || 'https://ipfs.io/ipfs/your-hash'}
`;

  const codeSnippets = { javascript: javascriptCode, python: pythonCode, curl: curlCode };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(codeSnippets[selectedLanguage]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="relative z-10 px-6 mb-16">
      <div className="max-w-3xl mx-auto">
        <div className="glass-card p-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-orbitron font-bold text-xl text-white flex items-center">
              <Code className="mr-2" /> NFT Minting Code Snippet
            </h3>
            <div className="flex space-x-2">
              {(['javascript', 'python', 'curl'] as const).map((lang) => (
                <button
                  key={lang}
                  onClick={() => setSelectedLanguage(lang)}
                  className={`px-3 py-1 text-sm rounded-md ${
                    selectedLanguage === lang
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                  }`}
                >
                  {lang === 'javascript' ? 'JS' : lang === 'python' ? 'PY' : 'cURL'}
                </button>
              ))}
              <button
                onClick={copyToClipboard}
                className="bg-gray-800 hover:bg-gray-700 text-white rounded-md px-3 py-1 flex items-center space-x-1 text-sm"
              >
                {copied ? <><Check className="w-4 h-4" /><span>Copied!</span></> : <><Copy className="w-4 h-4" /><span>Copy</span></>}
              </button>
            </div>
          </div>
          <div className="bg-gray-900 rounded-lg overflow-hidden">
            <pre className="p-4 overflow-x-auto text-sm font-mono text-gray-300">
              <code>{codeSnippets[selectedLanguage]}</code>
            </pre>
          </div>
          <p className="mt-4 text-sm text-gray-400">
            Replace <code>YOUR_API_KEY</code> with your actual Verbwire API key.
          </p>
          <div className="mt-4 p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-xl">
            <p className="text-yellow-300 text-sm">
              <strong>Pro Tip:</strong> Store your API keys in environment variables. Never hardcode them.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NFTSnippetGenerator;
