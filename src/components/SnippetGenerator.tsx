import React, { useState } from 'react';
import { Code, Copy, CheckCircle } from 'lucide-react';
import { TransferRequest, TransferResponse } from '../utils/api';

interface SnippetGeneratorProps {
  data: TransferResponse & TransferRequest;
}

const SnippetGenerator: React.FC<SnippetGeneratorProps> = ({ data }) => {
  const [copied, setCopied] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState<'javascript' | 'python' | 'curl'>('javascript');

  const generateSnippet = () => {
    const apiKey = 'BLOCKPLUG_API_KEY';
    
    switch (selectedLanguage) {
      case 'javascript':
        return `// BlockPlug Integration Snippet
import axios from 'axios';

const transferTokens = async () => {
  const response = await axios.post('${getApiUrl()}', {
    recipient_address: '${data.recipientAddress}',
    token_amount: '${data.amount}',
    chain: '${data.blockchain}'
  }, {
    headers: {
      'X-API-Key': process.env.${apiKey},
      'Content-Type': 'application/json'
    }
  });
  
  console.log('Transaction Hash:', response.data.transaction_hash);
  return response.data;
};

transferTokens();`;

      case 'python':
        return `# BlockPlug Integration Snippet
import requests
import os

def transfer_tokens():
    response = requests.post('${getApiUrl()}', 
        json={
            'recipient_address': '${data.recipientAddress}',
            'token_amount': '${data.amount}',
            'chain': '${data.blockchain}'
        },
        headers={
            'X-API-Key': os.getenv('${apiKey}'),
            'Content-Type': 'application/json'
        }
    )
    
    result = response.json()
    print(f"Transaction Hash: {result['transaction_hash']}")
    return result

transfer_tokens()`;

      case 'curl':
        return `# BlockPlug Integration Snippet
curl -X POST '${getApiUrl()}' \\
  -H 'X-API-Key: $${apiKey}' \\
  -H 'Content-Type: application/json' \\
  -d '{
    "recipient_address": "${data.recipientAddress}",
    "token_amount": "${data.amount}",
    "chain": "${data.blockchain}"
  }'`;

      default:
        return '';
    }
  };

  const getApiUrl = () => {
    return data.network === 'BDAG testnet' 
      ? 'https://api.blockplug.dev/v1/blockdag/transfer'
      : 'https://api.blockplug.dev/v1/transfer';
  };

  const copySnippet = () => {
    navigator.clipboard.writeText(generateSnippet());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="relative z-10 px-6 mb-16">
      <div className="max-w-4xl mx-auto">
        <div className="glass-card p-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <Code className="w-6 h-6 text-neon-green" />
              <h3 className="font-orbitron font-bold text-xl text-white">
                Integration Snippet
              </h3>
            </div>
            
            {/* Language Selector */}
            <div className="flex space-x-2">
              {[
                { key: 'javascript', label: 'JS' },
                { key: 'python', label: 'PY' },
                { key: 'curl', label: 'cURL' }
              ].map(lang => (
                <button
                  key={lang.key}
                  onClick={() => setSelectedLanguage(lang.key as any)}
                  className={`px-3 py-1 rounded-lg font-mono text-xs transition-all duration-300 ${
                    selectedLanguage === lang.key
                      ? 'bg-neon-green text-black'
                      : 'bg-white/10 text-gray-400 hover:bg-white/20'
                  }`}
                >
                  {lang.label}
                </button>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="code-block">
              <pre className="text-sm leading-relaxed">
                <code>{generateSnippet()}</code>
              </pre>
            </div>
            
            {/* Copy Button */}
            <button
              onClick={copySnippet}
              className="absolute top-4 right-4 flex items-center space-x-2 bg-black/50 hover:bg-black/70 px-3 py-2 rounded-lg transition-all duration-300"
            >
              {copied ? (
                <>
                  <CheckCircle className="w-4 h-4 text-neon-green" />
                  <span className="text-neon-green font-mono text-xs">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-400 font-mono text-xs">Copy</span>
                </>
              )}
            </button>
          </div>

          <div className="mt-6 p-4 bg-blue-500/10 border border-blue-500/30 rounded-xl">
            <p className="text-blue-300 font-mono text-sm">
              <strong>Pro Tip:</strong> Replace the API key placeholder with your actual{' '}
              {data.network === 'BDAG testnet' ? 'BlockDAG' : 'Verbwire'} API key and 
              customize the parameters for your specific use case.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SnippetGenerator;