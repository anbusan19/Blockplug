import axios from 'axios';

// ================== ENV CONFIG ==================
const VERBWIRE_API_KEY = import.meta.env.VITE_REACT_APP_VERBWIRE_API_KEY;
const BLOCKDAG_API_KEY = import.meta.env.VITE_REACT_APP_BLOCKDAG_API_KEY;

// ================== BASE URL ==================
const VERBWIRE_API_BASE_URL = 'https://api.verbwire.com/v1';

// ================== HEADERS ==================
const getVerbwireHeaders = () => {
  return {
    'X-API-Key': VERBWIRE_API_KEY,
    accept: 'application/json',
  };
};

// ================== ENDPOINTS ==================
const VERBWIRE_ENDPOINTS = {
  // NFT Minting
  QUICK_MINT_FROM_FILE: `${VERBWIRE_API_BASE_URL}/nft/mint/quickMintFromFile`,
  MINT_FROM_FILE: `${VERBWIRE_API_BASE_URL}/nft/mint/mintFromFile`,

  // NFT Storage
  STORE_FILE: `${VERBWIRE_API_BASE_URL}/nft/store/file`,

  // NFT Transfer
  TRANSFER_TOKEN: `${VERBWIRE_API_BASE_URL}/nft/update/transferToken`,
  CROSS_CHAIN_SEND: `${VERBWIRE_API_BASE_URL}/nft/send/crossChainSend`,

  // User Operations
  DEPLOYED_CONTRACTS: `${VERBWIRE_API_BASE_URL}/nft/userOps/deployedContracts`,
  NFTS_MINTED: `${VERBWIRE_API_BASE_URL}/nft/userOps/nftsMinted`,
  IPFS_UPLOADS: `${VERBWIRE_API_BASE_URL}/nft/userOps/ipfsUploads`,
};

// ================== CHAINS ==================
export const SUPPORTED_CHAINS = {
  ETHEREUM: 'ethereum',
  GOERLI: 'goerli',
  POLYGON: 'polygon',
  MUMBAI: 'mumbai',
  AVALANCHE: 'avalanche',
  FUJI: 'fuji',
  BSC: 'bsc',
  BSC_TESTNET: 'bsc-testnet',
};

export const CHAIN_DISPLAY_NAMES: Record<string, string> = {
  ethereum: 'Ethereum Mainnet',
  goerli: 'Ethereum Goerli',
  polygon: 'Polygon Mainnet',
  mumbai: 'Polygon Mumbai',
  avalanche: 'Avalanche C-Chain',
  fuji: 'Avalanche Fuji',
  bsc: 'Binance Smart Chain',
  'bsc-testnet': 'BSC Testnet',
  'BDAG testnet': 'BDAG Testnet',
};

// ================== TYPES ==================
export interface TransferRequest {
  recipientAddress: string;
  amount: string;
  blockchain: string;
  senderAddress?: string;
}

export interface TransferResponse {
  success: boolean;
  transactionHash?: string;
  error?: string;
  network?: string;
}

export interface NFTUploadResponse {
  success: boolean;
  ipfs_url?: string;
  cid?: string;
  error?: string;
}

export interface DeployedContract {
  chain: string;
  contractAddress: string;
  contractType: string;
  deployedOn: string;
  name: string;
  symbol: string;
}

export interface MintedNFT {
  chain: string;
  contractAddress: string;
  tokenId: string;
  name: string;
  description: string;
  imageUrl: string;
  mintedOn: string;
}

export interface IPFSUpload {
  cid: string;
  fileName: string;
  fileType: string;
  uploadedOn: string;
  url: string;
}

export interface NFTMintResponse {
  success: boolean;
  transaction_hash?: string;
  token_id?: string;
  error?: string;
  contract_address?: string;
  metadata_url?: string;
}

// ================== TOKEN TRANSFERS ==================
export const transferTokensVerbwire = async (
  data: TransferRequest
): Promise<TransferResponse> => {
  try {
    const chainMap: Record<string, string> = {
      Goerli: 'goerli',
      'Polygon Mumbai': 'mumbai',
    };

    const chain = chainMap[data.blockchain];
    if (!chain) {
      throw new Error(`Unsupported blockchain: ${data.blockchain}`);
    }

    // Simulated transfer (Verbwire doesn’t provide direct native token transfers)
    console.log('Simulating native token transfer:', {
      chain,
      fromAddress: data.senderAddress || window.ethereum?.selectedAddress || '',
      toAddress: data.recipientAddress,
      amount: data.amount,
    });

    await new Promise((resolve) => setTimeout(resolve, 1500));

    const fakeTransactionHash = `0x${Math.random()
      .toString(16)
      .substring(2, 66)}`;

    return { success: true, transactionHash: fakeTransactionHash, network: data.blockchain };
  } catch (error: any) {
    console.error('Token transfer error:', error);
    return {
      success: false,
      error: error.response?.data?.message || error.message || 'Failed to process transfer',
    };
  }
};

export const transferTokensBlockDAG = async (
  data: TransferRequest
): Promise<TransferResponse> => {
  try {
    await new Promise((resolve) => setTimeout(resolve, 1500));
    return {
      success: true,
      transactionHash: `bdag_${Math.random().toString(16).substring(2, 62)}`,
      network: data.blockchain,
    };
  } catch (error) {
    console.error('BlockDAG API error:', error);
    return { success: false, error: 'Failed to process transfer via BlockDAG API' };
  }
};

export const transferTokens = async (data: TransferRequest): Promise<TransferResponse> => {
  if (data.blockchain === 'BDAG testnet') {
    return transferTokensBlockDAG(data);
  }
  return transferTokensVerbwire(data);
};

// ================== NFT TRANSFERS ==================
export const transferNFT = async (data: {
  chain: string;
  contractAddress: string;
  tokenId: string;
  fromAddress: string;
  toAddress: string;
}): Promise<TransferResponse> => {
  try {
    const formData = new FormData();
    formData.append('chain', data.chain);
    formData.append('contractAddress', data.contractAddress);
    formData.append('tokenId', data.tokenId);
    formData.append('fromAddress', data.fromAddress);
    formData.append('toAddress', data.toAddress);

    const response = await axios.post(VERBWIRE_ENDPOINTS.TRANSFER_TOKEN, formData, {
      headers: { ...getVerbwireHeaders(), 'Content-Type': 'multipart/form-data' },
    });

    if (response.data?.transfer_token?.transaction_hash) {
      return {
        success: true,
        transactionHash: response.data.transfer_token.transaction_hash,
        network: data.chain,
      };
    }
    throw new Error('Invalid response from NFT transfer');
  } catch (error: any) {
    console.error('NFT transfer error:', error);
    return {
      success: false,
      error: error.response?.data?.message || error.message || 'Failed to transfer NFT',
    };
  }
};

export const crossChainSendNFT = async (data: {
  sourceChain: string;
  destinationChain: string;
  contractAddress: string;
  tokenId: string;
  recipientAddress: string;
}): Promise<TransferResponse> => {
  try {
    const formData = new FormData();
    formData.append('sourceChain', data.sourceChain);
    formData.append('destinationChain', data.destinationChain);
    formData.append('contractAddress', data.contractAddress);
    formData.append('tokenId', data.tokenId);
    formData.append('recipientAddress', data.recipientAddress);

    const response = await axios.post(VERBWIRE_ENDPOINTS.CROSS_CHAIN_SEND, formData, {
      headers: { ...getVerbwireHeaders(), 'Content-Type': 'multipart/form-data' },
    });

    if (response.data?.cross_chain_send?.transaction_hash) {
      return {
        success: true,
        transactionHash: response.data.cross_chain_send.transaction_hash,
        network: `${data.sourceChain} → ${data.destinationChain}`,
      };
    }
    throw new Error('Invalid response from cross-chain NFT transfer');
  } catch (error: any) {
    console.error('Cross-chain NFT transfer error:', error);
    return {
      success: false,
      error:
        error.response?.data?.message || error.message || 'Failed to process cross-chain transfer',
    };
  }
};

// ================== USER OPS ==================
export const getDeployedContracts = async (): Promise<DeployedContract[]> => {
  try {
    const response = await axios.get(VERBWIRE_ENDPOINTS.DEPLOYED_CONTRACTS, {
      headers: getVerbwireHeaders(),
    });
    return response.data?.deployed_contracts?.map((c: any) => ({
      chain: c.chain || '',
      contractAddress: c.contract_address || '',
      contractType: c.contract_type || '',
      deployedOn: c.deployed_on || '',
      name: c.name || '',
      symbol: c.symbol || '',
    })) || [];
  } catch (error) {
    console.error('Error fetching deployed contracts:', error);
    return [];
  }
};

export const getNFTsMinted = async (): Promise<MintedNFT[]> => {
  try {
    const response = await axios.get(VERBWIRE_ENDPOINTS.NFTS_MINTED, {
      headers: getVerbwireHeaders(),
    });
    return response.data?.nfts_minted?.map((n: any) => ({
      chain: n.chain || '',
      contractAddress: n.contract_address || '',
      tokenId: n.token_id || '',
      name: n.name || '',
      description: n.description || '',
      imageUrl: n.image_url || '',
      mintedOn: n.minted_on || '',
    })) || [];
  } catch (error) {
    console.error('Error fetching minted NFTs:', error);
    return [];
  }
};

export const getIPFSUploads = async (): Promise<IPFSUpload[]> => {
  try {
    const response = await axios.get(VERBWIRE_ENDPOINTS.IPFS_UPLOADS, {
      headers: getVerbwireHeaders(),
    });
    return response.data?.ipfs_uploads?.map((u: any) => ({
      cid: u.cid || '',
      fileName: u.file_name || '',
      fileType: u.file_type || '',
      uploadedOn: u.uploaded_on || '',
      url: u.url || '',
    })) || [];
  } catch (error) {
    console.error('Error fetching IPFS uploads:', error);
    return [];
  }
};

// ================== NFT MINTING ==================
export const uploadFileToIPFS = async (file: File): Promise<NFTUploadResponse> => {
  try {
    const formData = new FormData();
    formData.append('filePath', file);

    const response = await axios.post(VERBWIRE_ENDPOINTS.STORE_FILE, formData, {
      headers: { ...getVerbwireHeaders(), 'Content-Type': 'multipart/form-data' },
    });

    if (response.data?.ipfs_storage?.ipfs_url) {
      return {
        success: true,
        ipfs_url: response.data.ipfs_storage.ipfs_url,
        cid: response.data.ipfs_storage.ipfs_url.split('/').pop(),
      };
    }
    throw new Error('Invalid response from IPFS upload');
  } catch (error: any) {
    console.error('IPFS upload error:', error);
    return {
      success: false,
      error: error.response?.data?.message || error.message || 'Failed to upload to IPFS',
    };
  }
};

export const quickMintNFTFromFile = async (data: {
  chain: string;
  recipientAddress: string;
  file: File;
  name: string;
  description: string;
  quantity?: number;
  contractType?: string;
}): Promise<NFTMintResponse> => {
  try {
    const formData = new FormData();
    formData.append('chain', data.chain);
    formData.append('recipientAddress', data.recipientAddress);
    formData.append('filePath', data.file);
    formData.append('name', data.name);
    formData.append('description', data.description);
    if (data.quantity) formData.append('quantity', data.quantity.toString());
    if (data.contractType) formData.append('contractType', data.contractType);

    const response = await axios.post(VERBWIRE_ENDPOINTS.QUICK_MINT_FROM_FILE, formData, {
      headers: { ...getVerbwireHeaders(), 'Content-Type': 'multipart/form-data' },
    });

    if (response.data?.quick_mint?.transaction_hash) {
      return {
        success: true,
        transaction_hash: response.data.quick_mint.transaction_hash,
        token_id: response.data.quick_mint.token_id,
        contract_address: response.data.quick_mint.contract_address,
        metadata_url: response.data.quick_mint.metadata_url,
      };
    }
    throw new Error('Invalid response from NFT minting');
  } catch (error: any) {
    console.error('NFT minting error:', error);
    return {
      success: false,
      error: error.response?.data?.message || error.message || 'Failed to mint NFT',
    };
  }
};

export const mintNFTFromFile = async (data: {
  chain: string;
  contractAddress: string;
  recipientAddress: string;
  file: File;
  name: string;
  description: string;
  attributes?: Array<{ trait_type: string; value: string }>;
}): Promise<NFTMintResponse> => {
  try {
    const formData = new FormData();
    formData.append('chain', data.chain);
    formData.append('contractAddress', data.contractAddress);
    formData.append('recipientAddress', data.recipientAddress);
    formData.append('filePath', data.file);
    formData.append('name', data.name);
    formData.append('description', data.description);
    if (data.attributes) formData.append('attributes', JSON.stringify(data.attributes));

    const response = await axios.post(VERBWIRE_ENDPOINTS.MINT_FROM_FILE, formData, {
      headers: { ...getVerbwireHeaders(), 'Content-Type': 'multipart/form-data' },
    });

    if (response.data?.mint_from_file?.transaction_hash) {
      return {
        success: true,
        transaction_hash: response.data.mint_from_file.transaction_hash,
        token_id: response.data.mint_from_file.token_id,
        contract_address: data.contractAddress,
        metadata_url: response.data.mint_from_file.metadata_url,
      };
    }
    throw new Error('Invalid response from NFT minting');
  } catch (error: any) {
    console.error('NFT minting error:', error);
    return {
      success: false,
      error: error.response?.data?.message || error.message || 'Failed to mint NFT',
    };
  }
};

export const mintNFTFromMetadata = async (data: {
  chain: string;
  recipientAddress: string;
  imageUrl: string;
  name: string;
  description: string;
}): Promise<NFTMintResponse> => {
  try {
    console.log('Simulating NFT minting with metadata:', data);
    await new Promise((resolve) => setTimeout(resolve, 2000));

    const fakeTransactionHash = `0x${Math.random().toString(16).substring(2, 66)}`;
    const fakeTokenId = Math.floor(Math.random() * 10000).toString();

    return { success: true, transaction_hash: fakeTransactionHash, token_id: fakeTokenId };
  } catch (error: any) {
    console.error('NFT minting error:', error);
    return {
      success: false,
      error: error.response?.data?.message || error.message || 'Failed to mint NFT',
    };
  }
};
