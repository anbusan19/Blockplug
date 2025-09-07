import React, { useState } from 'react';
import { uploadFileToIPFS } from '../utils/api';
import { Code, Copy, Check, Upload, Link } from 'lucide-react';
import { saveOperation, updateOperation, OperationType, OperationStatus } from '../utils/operations';

interface IPFSUploaderProps {}

interface UploadResult {
  success: boolean;
  url?: string;
  cid?: string;
  error?: string;
}

const IPFSUploader: React.FC<IPFSUploaderProps> = () => {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<UploadResult | null>(null);
  const [copied, setCopied] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      
      // Create preview for image files
      if (selectedFile.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (e) => {
          setPreview(e.target?.result as string);
        };
        reader.readAsDataURL(selectedFile);
      } else {
        setPreview(null);
      }
      
      // Reset result when new file is selected
      setResult(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!file) {
      setResult({
        success: false,
        error: 'Please select a file to upload'
      });
      return;
    }
    
    setLoading(true);
    setResult(null);
    
    // Create an operation to track the IPFS upload process
    const operation = saveOperation({
      type: OperationType.IPFS_UPLOAD,
      status: OperationStatus.PENDING,
      data: {
        fileName: file.name,
        fileSize: file.size,
        fileType: file.type
      }
    });
    
    try {
      const response = await uploadFileToIPFS(file);
      
      if (!response.success) {
        // Update operation status to failed
        updateOperation(operation.id, {
          status: OperationStatus.FAILED,
          error: response.error || 'Failed to upload file to IPFS'
        });
        throw new Error(response.error || 'Failed to upload file to IPFS');
      }
      
      // Update operation status to completed
      updateOperation(operation.id, {
        status: OperationStatus.COMPLETED,
        data: {
          ...operation.data,
          url: response.url,
          cid: response.cid
        }
      });
      
      setResult({
        success: true,
        url: response.url,
        cid: response.cid
      });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to upload file to IPFS';
      
      // Update operation status to failed if not already updated
      updateOperation(operation.id, {
        status: OperationStatus.FAILED,
        error: errorMessage
      });
      
      setResult({
        success: false,
        error: errorMessage
      });
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const resetForm = () => {
    setFile(null);
    setPreview(null);
    setResult(null);
  };

  return (
    <section className="relative z-10 px-6 mb-16">
      <div className="max-w-2xl mx-auto">
        <div className="glass-card p-8">
          <h2 className="font-orbitron text-2xl font-bold text-white mb-6 flex items-center">
            <Upload className="mr-2" />
            IPFS File Uploader
          </h2>
          
          {!result?.success ? (
            <form onSubmit={handleSubmit}>
              {/* File Upload */}
              <div className="mb-6">
                <label className="block text-white font-medium mb-2">
                  Select File to Upload
                </label>
                <div className="border-2 border-dashed border-gray-600 rounded-xl p-6 text-center hover:border-blue-500 transition-colors">
                  <input
                    type="file"
                    id="file-upload"
                    className="hidden"
                    onChange={handleFileChange}
                  />
                  <label
                    htmlFor="file-upload"
                    className="cursor-pointer flex flex-col items-center justify-center"
                  >
                    {preview ? (
                      <div className="mb-4">
                        <img
                          src={preview}
                          alt="Preview"
                          className="max-h-48 max-w-full rounded-lg"
                        />
                      </div>
                    ) : (
                      <Upload className="h-12 w-12 text-gray-400 mb-2" />
                    )}
                    
                    {file ? (
                      <div className="text-blue-400 font-medium">{file.name}</div>
                    ) : (
                      <div className="text-gray-400">
                        Drag & drop a file here, or click to select
                      </div>
                    )}
                    
                    {file && (
                      <div className="text-gray-500 text-sm mt-1">
                        {(file.size / 1024 / 1024).toFixed(2)} MB
                      </div>
                    )}
                  </label>
                </div>
              </div>
              
              {/* Error Message */}
              {result?.error && (
                <div className="mb-6 p-4 bg-red-500/20 border border-red-500/30 rounded-xl">
                  <p className="text-red-300 text-sm">
                    {result.error}
                  </p>
                </div>
              )}
              
              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading || !file}
                className={`w-full py-3 px-6 rounded-xl font-medium font-orbitron ${loading || !file ? 'bg-gray-700 text-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 text-white'}`}
              >
                {loading ? (
                  <span className="flex items-center justify-center">
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Uploading to IPFS...
                  </span>
                ) : (
                  'Upload to IPFS'
                )}
              </button>
            </form>
          ) : (
            <div className="success-container">
              {/* Success Message */}
              <div className="mb-6 p-6 bg-green-500/20 border border-green-500/30 rounded-xl text-center">
                <div className="inline-flex items-center justify-center bg-green-500/30 p-3 rounded-full mb-4">
                  <Check className="h-8 w-8 text-green-400" />
                </div>
                <h3 className="text-xl font-orbitron text-white mb-2">
                  File Successfully Uploaded to IPFS!
                </h3>
                <p className="text-gray-400">
                  Your file is now permanently stored on the InterPlanetary File System.
                </p>
              </div>
              
              {/* Preview */}
              {preview && (
                <div className="mb-6">
                  <label className="block text-white font-medium mb-2">
                    File Preview
                  </label>
                  <div className="bg-gray-900/50 rounded-xl p-4 flex justify-center">
                    <img
                      src={preview}
                      alt="Uploaded file"
                      className="max-h-48 max-w-full rounded-lg"
                    />
                  </div>
                </div>
              )}
              
              {/* IPFS URL */}
              <div className="mb-6">
                <label className="block text-white font-medium mb-2 flex items-center">
                  <Link className="h-4 w-4 mr-1" />
                  IPFS URL
                </label>
                <div className="flex">
                  <div className="bg-gray-900/50 rounded-l-xl p-4 flex-grow">
                    <code className="text-green-400 font-mono text-sm break-all">
                      {result.url}
                    </code>
                  </div>
                  <button
                    onClick={() => result.url && copyToClipboard(result.url)}
                    className="bg-gray-800 hover:bg-gray-700 rounded-r-xl px-4 flex items-center"
                  >
                    {copied ? <Check className="h-4 w-4 text-green-400" /> : <Copy className="h-4 w-4 text-gray-400" />}
                  </button>
                </div>
              </div>
              
              {/* IPFS CID */}
              {result.cid && (
                <div className="mb-6">
                  <label className="block text-white font-medium mb-2 flex items-center">
                    <Code className="h-4 w-4 mr-1" />
                    IPFS CID
                  </label>
                  <div className="flex">
                    <div className="bg-gray-900/50 rounded-l-xl p-4 flex-grow">
                      <code className="text-blue-400 font-mono text-sm break-all">
                        {result.cid}
                      </code>
                    </div>
                    <button
                      onClick={() => result.cid && copyToClipboard(result.cid)}
                      className="bg-gray-800 hover:bg-gray-700 rounded-r-xl px-4 flex items-center"
                    >
                      {copied ? <Check className="h-4 w-4 text-green-400" /> : <Copy className="h-4 w-4 text-gray-400" />}
                    </button>
                  </div>
                </div>
              )}
              
              {/* View on IPFS Button */}
              <div className="flex space-x-4">
                <a
                  href={result.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 px-6 rounded-xl font-medium font-orbitron bg-blue-600 hover:bg-blue-700 text-white text-center"
                >
                  View on IPFS
                </a>
                <button
                  onClick={resetForm}
                  className="flex-1 py-3 px-6 rounded-xl font-medium font-orbitron bg-gray-700 hover:bg-gray-600 text-white"
                >
                  Upload Another File
                </button>
              </div>
              
              {/* Code Snippet */}
              <div className="mt-8">
                <h3 className="font-orbitron font-bold text-xl text-white mb-4 flex items-center">
                  <Code className="inline-block mr-2 mb-1" />
                  Code Snippet
                </h3>
                <div className="bg-gray-900 rounded-lg overflow-hidden">
                  <pre className="p-4 overflow-x-auto text-sm font-mono text-gray-300">
                    <code>{`// Upload file to IPFS using Verbwire API
import axios from 'axios';

const uploadFileToIPFS = async (file) => {
  try {
    const formData = new FormData();
    formData.append('filePath', file);
    
    const response = await axios.post(
      'https://api.verbwire.com/v1/nft/store/file',
      formData,
      {
        headers: {
          'X-API-Key': 'YOUR_VERBWIRE_API_KEY',
          'Content-Type': 'multipart/form-data'
        }
      }
    );
    
    if (response.data && response.data.ipfs_url) {
      return {
        success: true,
        url: response.data.ipfs_url,
        cid: response.data.cid
      };
    } else {
      throw new Error('Invalid response from IPFS upload');
    }
  } catch (error) {
    console.error('IPFS upload error:', error);
    return {
      success: false,
      error: error.message || 'Failed to upload to IPFS'
    };
  }
};

// IPFS URL: ${result.url}
// IPFS CID: ${result.cid || ''}`}</code>
                  </pre>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default IPFSUploader;