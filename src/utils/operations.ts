import { v4 as uuidv4 } from 'uuid';

// Operation types
export enum OperationType {
  NFT_MINT = 'NFT_MINT',
  NFT_TRANSFER = 'NFT_TRANSFER',
  IPFS_UPLOAD = 'IPFS_UPLOAD',
  TOKEN_TRANSFER = 'TOKEN_TRANSFER',
  CONTRACT_DEPLOY = 'CONTRACT_DEPLOY'
}

// Operation status
export enum OperationStatus {
  PENDING = 'PENDING',
  COMPLETED = 'COMPLETED',
  FAILED = 'FAILED'
}

// Operation interface
export interface Operation {
  id: string;
  type: OperationType;
  status: OperationStatus;
  timestamp: number;
  data: any;
  error?: string;
}

// Local storage key
const OPERATIONS_STORAGE_KEY = 'blockplug_operations';

// Get all operations
export const getOperations = (): Operation[] => {
  try {
    const storedOperations = localStorage.getItem(OPERATIONS_STORAGE_KEY);
    return storedOperations ? JSON.parse(storedOperations) : [];
  } catch (error) {
    console.error('Failed to get operations:', error);
    return [];
  }
};

// Save operation
export const saveOperation = (operation: Omit<Operation, 'id' | 'timestamp'>): Operation => {
  try {
    const operations = getOperations();
    
    const newOperation: Operation = {
      ...operation,
      id: uuidv4(),
      timestamp: Date.now()
    };
    
    // Add to beginning of array for chronological order (newest first)
    operations.unshift(newOperation);
    
    // Limit to last 100 operations
    const limitedOperations = operations.slice(0, 100);
    
    localStorage.setItem(OPERATIONS_STORAGE_KEY, JSON.stringify(limitedOperations));
    
    return newOperation;
  } catch (error) {
    console.error('Failed to save operation:', error);
    return {
      id: uuidv4(),
      type: operation.type,
      status: operation.status,
      timestamp: Date.now(),
      data: operation.data,
      error: error instanceof Error ? error.message : 'Unknown error'
    };
  }
};

// Update operation
export const updateOperation = (id: string, updates: Partial<Omit<Operation, 'id' | 'timestamp'>>): Operation | null => {
  try {
    const operations = getOperations();
    
    const operationIndex = operations.findIndex(op => op.id === id);
    
    if (operationIndex === -1) {
      return null;
    }
    
    const updatedOperation = {
      ...operations[operationIndex],
      ...updates
    };
    
    operations[operationIndex] = updatedOperation;
    
    localStorage.setItem(OPERATIONS_STORAGE_KEY, JSON.stringify(operations));
    
    return updatedOperation;
  } catch (error) {
    console.error('Failed to update operation:', error);
    return null;
  }
};

// Delete operation
export const deleteOperation = (id: string): boolean => {
  try {
    const operations = getOperations();
    
    const filteredOperations = operations.filter(op => op.id !== id);
    
    if (filteredOperations.length === operations.length) {
      return false; // No operation was deleted
    }
    
    localStorage.setItem(OPERATIONS_STORAGE_KEY, JSON.stringify(filteredOperations));
    
    return true;
  } catch (error) {
    console.error('Failed to delete operation:', error);
    return false;
  }
};

// Clear all operations
export const clearOperations = (): boolean => {
  try {
    localStorage.removeItem(OPERATIONS_STORAGE_KEY);
    return true;
  } catch (error) {
    console.error('Failed to clear operations:', error);
    return false;
  }
};

// Helper function to format timestamp
export const formatTimestamp = (timestamp: number): string => {
  return new Date(timestamp).toLocaleString();
};

// Helper function to get operation type display name
export const getOperationTypeDisplayName = (type: OperationType): string => {
  const displayNames: Record<OperationType, string> = {
    [OperationType.NFT_MINT]: 'NFT Minting',
    [OperationType.NFT_TRANSFER]: 'NFT Transfer',
    [OperationType.IPFS_UPLOAD]: 'IPFS Upload',
    [OperationType.TOKEN_TRANSFER]: 'Token Transfer',
    [OperationType.CONTRACT_DEPLOY]: 'Contract Deployment'
  };
  
  return displayNames[type] || type;
};

// Helper function to get operation status display name
export const getOperationStatusDisplayName = (status: OperationStatus): string => {
  const displayNames: Record<OperationStatus, string> = {
    [OperationStatus.PENDING]: 'Pending',
    [OperationStatus.COMPLETED]: 'Completed',
    [OperationStatus.FAILED]: 'Failed'
  };
  
  return displayNames[status] || status;
};