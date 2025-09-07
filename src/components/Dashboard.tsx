import React, { useState, useEffect } from 'react';
import { Activity, FileText, Image, ArrowRight, ExternalLink, RefreshCw, Trash2 } from 'lucide-react';
import { getOperations, deleteOperation, clearOperations, OperationType, OperationStatus } from '../utils/operations';

const Dashboard: React.FC = () => {
  const [operations, setOperations] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [filter, setFilter] = useState<string>('all');

  // Fetch operations from local storage
  const fetchOperations = () => {
    setLoading(true);
    try {
      const ops = getOperations();
      setOperations(ops);
    } catch (error) {
      console.error('Error fetching operations:', error);
    } finally {
      setLoading(false);
    }
  };
  
  // Handle deleting a single operation
  const handleDeleteOperation = (id: string) => {
    deleteOperation(id);
    fetchOperations();
  };
  
  // Handle clearing all operations
  const handleClearOperations = () => {
    clearOperations();
    fetchOperations();
  };

  useEffect(() => {
    fetchOperations();
  }, []);

  const filteredOperations = filter === 'all' 
    ? operations 
    : operations.filter(op => {
        switch(filter) {
          case 'nft':
            return op.type === OperationType.NFT_MINT;
          case 'ipfs':
            return op.type === OperationType.IPFS_UPLOAD;
          case 'transfer':
            return op.type === OperationType.NFT_TRANSFER;
          default:
            return false;
        }
      });

  const getTypeIcon = (type: string) => {
    switch (type) {
      case OperationType.NFT_MINT:
        return <Image className="h-5 w-5 text-green-400" />;
      case OperationType.IPFS_UPLOAD:
        return <FileText className="h-5 w-5 text-blue-400" />;
      case OperationType.NFT_TRANSFER:
        return <ArrowRight className="h-5 w-5 text-yellow-400" />;
      default:
        return <Activity className="h-5 w-5 text-gray-400" />;
    }
  };

  const getStatusClass = (status: string) => {
    switch (status) {
      case OperationStatus.COMPLETED:
        return 'text-green-400';
      case OperationStatus.PENDING:
        return 'text-yellow-400';
      case OperationStatus.FAILED:
        return 'text-red-400';
      default:
        return 'text-gray-400';
    }
  };

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleString();
  };

  const getExplorerLink = (operation: any) => {
    if (operation.type === OperationType.NFT_MINT && operation.data?.contractAddress) {
      const network = operation.data.blockchain || 'goerli';
      if (network.includes('ethereum')) {
        return `https://etherscan.io/token/${operation.data.contractAddress}?a=${operation.data.tokenId}`;
      } else if (network.includes('goerli')) {
        return `https://goerli.etherscan.io/token/${operation.data.contractAddress}?a=${operation.data.tokenId}`;
      } else if (network.includes('polygon')) {
        return `https://polygonscan.com/token/${operation.data.contractAddress}?a=${operation.data.tokenId}`;
      } else if (network.includes('mumbai')) {
        return `https://mumbai.polygonscan.com/token/${operation.data.contractAddress}?a=${operation.data.tokenId}`;
      } else if (network.includes('avalanche')) {
        return `https://snowtrace.io/token/${operation.data.contractAddress}?a=${operation.data.tokenId}`;
      } else if (network.includes('fuji')) {
        return `https://testnet.snowtrace.io/token/${operation.data.contractAddress}?a=${operation.data.tokenId}`;
      } else if (network.includes('bsc')) {
        return network.includes('testnet') 
          ? `https://testnet.bscscan.com/token/${operation.data.contractAddress}?a=${operation.data.tokenId}`
          : `https://bscscan.com/token/${operation.data.contractAddress}?a=${operation.data.tokenId}`;
      }
    } else if (operation.type === OperationType.IPFS_UPLOAD && operation.data?.cid) {
      return `https://ipfs.io/ipfs/${operation.data.cid}`;
    } else if (operation.type === OperationType.NFT_TRANSFER && operation.data?.transactionHash) {
      const network = operation.data.blockchain || 'goerli';
      if (network.includes('ethereum')) {
        return `https://etherscan.io/tx/${operation.data.transactionHash}`;
      } else if (network.includes('goerli')) {
        return `https://goerli.etherscan.io/tx/${operation.data.transactionHash}`;
      } else if (network.includes('polygon')) {
        return `https://polygonscan.com/tx/${operation.data.transactionHash}`;
      } else if (network.includes('mumbai')) {
        return `https://mumbai.polygonscan.com/tx/${operation.data.transactionHash}`;
      } else if (network.includes('avalanche')) {
        return `https://snowtrace.io/tx/${operation.data.transactionHash}`;
      } else if (network.includes('fuji')) {
        return `https://testnet.snowtrace.io/tx/${operation.data.transactionHash}`;
      } else if (network.includes('bsc')) {
        return network.includes('testnet') 
          ? `https://testnet.bscscan.com/tx/${operation.data.transactionHash}`
          : `https://bscscan.com/tx/${operation.data.transactionHash}`;
      }
    }
    return null;
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-6 glass-card neon-border">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-orbitron text-white">Operations Dashboard</h2>
        <div className="flex space-x-2">
          <button 
            onClick={fetchOperations}
            className="flex items-center px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition-colors"
          >
            <RefreshCw className="h-4 w-4 mr-1" />
            Refresh
          </button>
          <button 
            onClick={handleClearOperations}
            className="flex items-center px-3 py-1 bg-red-600 hover:bg-red-700 text-white rounded-md transition-colors"
          >
            <Trash2 className="h-4 w-4 mr-1" />
            Clear All
          </button>
        </div>
      </div>

      <div className="flex gap-4 mb-6">
        <button 
          className={`px-4 py-2 rounded-md ${filter === 'all' ? 'bg-blue-600 text-white' : 'bg-gray-800 text-gray-300 hover:bg-gray-700'}`}
          onClick={() => setFilter('all')}
        >
          All
        </button>
        <button 
          className={`px-4 py-2 rounded-md ${filter === 'nft' ? 'bg-blue-600 text-white' : 'bg-gray-800 text-gray-300 hover:bg-gray-700'}`}
          onClick={() => setFilter('nft')}
        >
          NFT Minting
        </button>
        <button 
          className={`px-4 py-2 rounded-md ${filter === 'ipfs' ? 'bg-blue-600 text-white' : 'bg-gray-800 text-gray-300 hover:bg-gray-700'}`}
          onClick={() => setFilter('ipfs')}
        >
          IPFS Uploads
        </button>
        <button 
          className={`px-4 py-2 rounded-md ${filter === 'transfer' ? 'bg-blue-600 text-white' : 'bg-gray-800 text-gray-300 hover:bg-gray-700'}`}
          onClick={() => setFilter('transfer')}
        >
          NFT Transfers
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
        </div>
      ) : filteredOperations.length === 0 ? (
        <div className="text-center py-12 text-gray-400">
          <p>No operations found</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredOperations.map((operation) => (
            <div key={operation.id} className="p-4 bg-gray-800 rounded-lg border border-gray-700 hover:border-blue-500 transition-colors">
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  {getTypeIcon(operation.type)}
                  <div>
                    <div className="font-medium text-white capitalize">
                      {operation.type === OperationType.NFT_MINT && operation.data?.name ? operation.data.name : 
                       operation.type === OperationType.IPFS_UPLOAD && operation.data?.fileName ? operation.data.fileName :
                       operation.type === OperationType.NFT_TRANSFER ? 'NFT Transfer' :
                       operation.type}
                    </div>
                    <div className="text-sm text-gray-400">{formatDate(operation.timestamp)}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`text-sm font-medium ${getStatusClass(operation.status)} capitalize`}>
                    {operation.status === OperationStatus.COMPLETED ? 'Completed' : 
                     operation.status === OperationStatus.PENDING ? 'Pending' : 
                     operation.status === OperationStatus.FAILED ? 'Failed' : 
                     operation.status}
                  </span>
                  {getExplorerLink(operation) && (
                    <a 
                      href={getExplorerLink(operation) || '#'} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-blue-400 hover:text-blue-300 transition-colors"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  )}
                  <button 
                    onClick={() => handleDeleteOperation(operation.id)}
                    className="text-gray-400 hover:text-red-500 transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
              
              <div className="mt-3 text-sm text-gray-400">
                {operation.type === OperationType.NFT_MINT && operation.status !== OperationStatus.FAILED && (
                  <div className="flex flex-col gap-1">
                    {operation.data?.description && (
                      <div><span className="text-gray-500">Description:</span> {operation.data.description}</div>
                    )}
                    {operation.data?.blockchain && (
                      <div><span className="text-gray-500">Network:</span> {operation.data.blockchain}</div>
                    )}
                    {operation.data?.tokenId && (
                      <div><span className="text-gray-500">Token ID:</span> {operation.data.tokenId}</div>
                    )}
                    {operation.data?.contractAddress && (
                      <div><span className="text-gray-500">Contract:</span> {operation.data.contractAddress}</div>
                    )}
                    {operation.data?.transactionHash && (
                      <div><span className="text-gray-500">Transaction:</span> {operation.data.transactionHash.substring(0, 10)}...{operation.data.transactionHash.substring(operation.data.transactionHash.length - 8)}</div>
                    )}
                  </div>
                )}
                
                {operation.type === OperationType.IPFS_UPLOAD && operation.status !== OperationStatus.FAILED && (
                  <div className="flex flex-col gap-1">
                    {operation.data?.fileSize && (
                      <div><span className="text-gray-500">Size:</span> {(operation.data.fileSize / 1024).toFixed(2)} KB</div>
                    )}
                    {operation.data?.fileType && (
                      <div><span className="text-gray-500">Type:</span> {operation.data.fileType}</div>
                    )}
                    {operation.data?.cid && (
                      <div><span className="text-gray-500">CID:</span> {operation.data.cid}</div>
                    )}
                    {operation.data?.url && (
                      <div>
                        <span className="text-gray-500">URL:</span>{' '}
                        <a 
                          href={operation.data.url} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-blue-500 hover:underline"
                        >
                          {operation.data.url.substring(0, 30)}...
                        </a>
                      </div>
                    )}
                  </div>
                )}
                
                {operation.type === OperationType.NFT_TRANSFER && operation.status !== OperationStatus.FAILED && (
                  <div className="flex flex-col gap-1">
                    {operation.data?.fromAddress && (
                      <div><span className="text-gray-500">From:</span> {operation.data.fromAddress}</div>
                    )}
                    {operation.data?.toAddress && (
                      <div><span className="text-gray-500">To:</span> {operation.data.toAddress}</div>
                    )}
                    {operation.data?.blockchain && (
                      <div><span className="text-gray-500">Network:</span> {operation.data.blockchain}</div>
                    )}
                    {operation.data?.transactionHash && (
                      <div><span className="text-gray-500">Transaction:</span> {operation.data.transactionHash.substring(0, 10)}...{operation.data.transactionHash.substring(operation.data.transactionHash.length - 8)}</div>
                    )}
                  </div>
                )}
                
                {operation.status === OperationStatus.FAILED && (
                  <div className="text-red-400 mt-1">
                    Error: {operation.data?.errorMessage || 'Unknown error'}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;