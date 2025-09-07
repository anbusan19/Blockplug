import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import TransferForm from './components/TransferForm';
import NFTMinter from './components/NFTMinter';
import DeFiCards from './components/DeFiCards';
import Footer from './components/Footer';
import TransactionResult from './components/TransactionResult';
import SnippetGenerator from './components/SnippetGenerator';
import IPFSUploader from './components/IPFSUploader';
import TokenTransfer from './components/TokenTransfer';
import TokenTransferResult from './components/TokenTransferResult';
import TestWorkflow from './components/TestWorkflow';
import Dashboard from './components/Dashboard';
import { TransferRequest, TransferResponse } from './utils/api';

function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [transferResult, setTransferResult] = useState<(TransferResponse & TransferRequest) | null>(null);
  const [tokenTransferResult, setTokenTransferResult] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<'transfer' | 'nft' | 'ipfs' | 'token' | 'test' | 'dashboard'>('transfer');
  
  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };
  
  const handleTransferSuccess = (data: TransferResponse & TransferRequest) => {
    setTransferResult(data);
  };
  
  const handleTokenTransferSuccess = (data: any) => {
    setTokenTransferResult(data);
  };

  return (
    <div className="min-h-screen bg-dark-bg text-white relative">
      {/* Geometric Background */}
      <div className="geometric-bg">
        <div className="absolute inset-0 hexagon-grid" />
        <div className="absolute inset-0 node-pattern" />
      </div>

      {/* Main Content */}
      <Header darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      <Hero />
      
      {/* Tab Navigation */}
      <div className="max-w-2xl mx-auto mb-8 px-6">
        <div className="flex rounded-lg overflow-hidden">
          <button 
            className={`flex-1 py-3 font-orbitron font-medium ${activeTab === 'transfer' ? 'bg-blue-600 text-white' : 'bg-gray-800 text-gray-400 hover:bg-gray-700'}`}
            onClick={() => setActiveTab('transfer')}
          >
            Token Transfer
          </button>
          <button 
            className={`flex-1 py-3 font-orbitron font-medium ${activeTab === 'nft' ? 'bg-blue-600 text-white' : 'bg-gray-800 text-gray-400 hover:bg-gray-700'}`}
            onClick={() => setActiveTab('nft')}
          >
            NFT Minter
          </button>
          <button 
            className={`flex-1 py-3 font-orbitron font-medium ${activeTab === 'ipfs' ? 'bg-blue-600 text-white' : 'bg-gray-800 text-gray-400 hover:bg-gray-700'}`}
            onClick={() => setActiveTab('ipfs')}
          >
            IPFS Storage
          </button>
          <button 
            className={`flex-1 py-3 font-orbitron font-medium ${activeTab === 'token' ? 'bg-blue-600 text-white' : 'bg-gray-800 text-gray-400 hover:bg-gray-700'}`}
            onClick={() => setActiveTab('token')}
          >
            NFT Transfer
          </button>
          <button 
            className={`flex-1 py-3 font-orbitron font-medium ${activeTab === 'test' ? 'bg-blue-600 text-white' : 'bg-gray-800 text-gray-400 hover:bg-gray-700'}`}
            onClick={() => setActiveTab('test')}
          >
            Test
          </button>
          <button 
            className={`flex-1 py-3 font-orbitron font-medium ${activeTab === 'dashboard' ? 'bg-blue-600 text-white' : 'bg-gray-800 text-gray-400 hover:bg-gray-700'}`}
            onClick={() => setActiveTab('dashboard')}
          >
            Dashboard
          </button>
        </div>
      </div>
      
      {/* Active Component */}
      {activeTab === 'transfer' ? (
        <>
          <TransferForm onTransferSuccess={handleTransferSuccess} />
          
          {/* Show results only after successful transfer */}
          {transferResult && (
            <>
              <TransactionResult data={transferResult} />
              <SnippetGenerator data={transferResult} />
            </>
          )}
        </>
      ) : activeTab === 'nft' ? (
        <NFTMinter />
      ) : activeTab === 'ipfs' ? (
        <IPFSUploader />
      ) : activeTab === 'token' ? (
        <>
          <TokenTransfer onTransferSuccess={handleTokenTransferSuccess} />
          
          {/* Show results only after successful token transfer */}
          {tokenTransferResult && (
            <TokenTransferResult data={tokenTransferResult} />
          )}
        </>
      ) : activeTab === 'dashboard' ? (
        <Dashboard />
      ) : (
        <TestWorkflow />
      )}
      
      <DeFiCards />
      <Footer />
    </div>
  );
}

export default App;