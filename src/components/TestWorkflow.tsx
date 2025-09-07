import React, { useState } from 'react';
import { Play, Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import { runAllTests } from '../utils/test-workflow';

const TestWorkflow: React.FC = () => {
  const [isRunning, setIsRunning] = useState(false);
  const [results, setResults] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const handleRunTests = async () => {
    setIsRunning(true);
    setError(null);
    setResults(null);

    try {
      const testResults = await runAllTests();
      setResults(testResults);
    } catch (err: any) {
      setError(err.message || 'An error occurred during testing');
    } finally {
      setIsRunning(false);
    }
  };

  return (
    <section className="relative z-10 px-6 mb-16">
      <div className="max-w-2xl mx-auto">
        <div className="glass-card p-8">
          <h2 className="font-orbitron font-bold text-2xl text-white mb-4 text-center">
            End-to-End Workflow Testing
          </h2>
          
          <div className="mb-6">
            <p className="text-gray-300 mb-4">
              This tool tests the complete workflow of the Blockplug application, including:
            </p>
            <ul className="list-disc pl-6 text-gray-300 space-y-2">
              <li>Token transfers</li>
              <li>NFT transfers</li>
              <li>Cross-chain transfers</li>
              <li>IPFS uploads</li>
              <li>NFT minting</li>
            </ul>
          </div>

          <button
            onClick={handleRunTests}
            disabled={isRunning}
            className="w-full btn-primary flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed mb-6"
          >
            {isRunning ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Running Tests...</span>
              </>
            ) : (
              <>
                <Play className="w-5 h-5" />
                <span>Run All Tests</span>
              </>
            )}
          </button>

          {/* Error Display */}
          {error && (
            <div className="flex items-center space-x-2 p-4 bg-red-500/10 border border-red-500/30 rounded-xl mb-6">
              <AlertCircle className="w-5 h-5 text-red-400" />
              <span className="text-red-400 font-mono text-sm">{error}</span>
            </div>
          )}

          {/* Results Display */}
          {results && (
            <div className="space-y-4">
              <div className="flex items-center space-x-2 p-4 bg-green-500/10 border border-green-500/30 rounded-xl">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span className="text-green-400 font-mono text-sm">All tests completed successfully!</span>
              </div>
              
              <div className="bg-gray-900/50 rounded-xl p-4">
                <h3 className="font-orbitron font-bold text-lg text-white mb-4">
                  Test Results
                </h3>
                <div className="space-y-4">
                  {/* Token Transfer Results */}
                  <div className="bg-gray-800/50 rounded-lg p-3">
                    <h4 className="font-mono text-neon-green mb-2">Token Transfer</h4>
                    <pre className="text-xs text-gray-300 overflow-x-auto">
                      {JSON.stringify(results.tokenTransfer, null, 2)}
                    </pre>
                  </div>
                  
                  {/* NFT Transfer Results */}
                  <div className="bg-gray-800/50 rounded-lg p-3">
                    <h4 className="font-mono text-neon-green mb-2">NFT Transfer</h4>
                    <pre className="text-xs text-gray-300 overflow-x-auto">
                      {JSON.stringify(results.nftTransfer, null, 2)}
                    </pre>
                  </div>
                  
                  {/* Cross-Chain Transfer Results */}
                  <div className="bg-gray-800/50 rounded-lg p-3">
                    <h4 className="font-mono text-neon-green mb-2">Cross-Chain Transfer</h4>
                    <pre className="text-xs text-gray-300 overflow-x-auto">
                      {JSON.stringify(results.crossChain, null, 2)}
                    </pre>
                  </div>
                  
                  {/* IPFS Upload Results */}
                  <div className="bg-gray-800/50 rounded-lg p-3">
                    <h4 className="font-mono text-neon-green mb-2">IPFS Upload</h4>
                    <pre className="text-xs text-gray-300 overflow-x-auto">
                      {JSON.stringify(results.ipfsUpload, null, 2)}
                    </pre>
                  </div>
                  
                  {/* NFT Mint Results */}
                  <div className="bg-gray-800/50 rounded-lg p-3">
                    <h4 className="font-mono text-neon-green mb-2">NFT Mint</h4>
                    <pre className="text-xs text-gray-300 overflow-x-auto">
                      {JSON.stringify(results.nftMint, null, 2)}
                    </pre>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default TestWorkflow;