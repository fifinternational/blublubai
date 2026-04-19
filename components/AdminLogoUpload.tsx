import React, { useState, useRef } from 'react';
import { Upload, X, Check, AlertCircle, Image as ImageIcon, Trash2 } from 'lucide-react';
import { uploadLogo, deleteLogo, validateImageFile, getLogoUrl, getPlaceholderLogo } from '../lib/storage/logoUtils';

interface LogoUploadItem {
  symbol: string;
  file: File | null;
  preview: string;
  isUploading: boolean;
  uploadResult?: { success: boolean; logoUrl?: string; error?: string };
}

interface AdminLogoUploadProps {
  onUploadComplete?: (symbol: string, logoUrl: string) => void;
  onDeleteComplete?: (symbol: string) => void;
}

const AdminLogoUpload: React.FC<AdminLogoUploadProps> = ({ 
  onUploadComplete, 
  onDeleteComplete 
}) => {
  const [uploadItems, setUploadItems] = useState<LogoUploadItem[]>([]);
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (files: FileList | null) => {
    if (!files) return;

    const newItems: LogoUploadItem[] = [];
    
    Array.from(files).forEach((file) => {
      const validation = validateImageFile(file);
      
      if (!validation.isValid) {
        // Show error but still add to list with error state
        newItems.push({
          symbol: '',
          file,
          preview: '',
          isUploading: false,
          uploadResult: { success: false, error: validation.error }
        });
        return;
      }

      // Create preview
      const reader = new FileReader();
      reader.onload = (e) => {
        const preview = e.target?.result as string;
        setUploadItems(prev => [...prev, {
          symbol: '',
          file,
          preview,
          isUploading: false
        }]);
      };
      reader.readAsDataURL(file);
    });
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    handleFileSelect(e.dataTransfer.files);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const updateSymbol = (index: number, symbol: string) => {
    setUploadItems(prev => prev.map((item, i) => 
      i === index ? { ...item, symbol: symbol.toUpperCase() } : item
    ));
  };

  const uploadSingleLogo = async (index: number) => {
    const item = uploadItems[index];
    
    if (!item.file || !item.symbol) {
      setUploadItems(prev => prev.map((item, i) => 
        i === index ? { 
          ...item, 
          uploadResult: { success: false, error: 'File and symbol are required' } 
        } : item
      ));
      return;
    }

    setUploadItems(prev => prev.map((item, i) => 
      i === index ? { ...item, isUploading: true } : item
    ));

    try {
      const result = await uploadLogo(item.file, item.symbol);
      
      setUploadItems(prev => prev.map((item, i) => 
        i === index ? { 
          ...item, 
          isUploading: false, 
          uploadResult: result 
        } : item
      ));

      if (result.success && result.logoUrl) {
        onUploadComplete?.(item.symbol, result.logoUrl);
      }
    } catch (error) {
      setUploadItems(prev => prev.map((item, i) => 
        i === index ? { 
          ...item, 
          isUploading: false, 
          uploadResult: { success: false, error: 'Upload failed' } 
        } : item
      ));
    }
  };

  const uploadAllLogos = async () => {
    for (let i = 0; i < uploadItems.length; i++) {
      await uploadSingleLogo(i);
    }
  };

  const removeItem = (index: number) => {
    setUploadItems(prev => prev.filter((_, i) => i !== index));
  };

  const clearAll = () => {
    setUploadItems([]);
  };

  const getStatusIcon = (item: LogoUploadItem) => {
    if (item.isUploading) {
      return <div className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />;
    }
    
    if (item.uploadResult) {
      if (item.uploadResult.success) {
        return <Check className="w-5 h-5 text-green-500" />;
      } else {
        return <AlertCircle className="w-5 h-5 text-red-500" />;
      }
    }
    
    return null;
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
          <ImageIcon className="text-blue-600" />
          Admin Logo Upload
        </h2>

        {/* Drop Zone */}
        <div
          className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
            isDragOver 
              ? 'border-blue-500 bg-blue-50' 
              : 'border-gray-300 hover:border-gray-400'
          }`}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
        >
          <Upload className="mx-auto mb-4 text-gray-400" size={48} />
          <p className="text-lg font-semibold mb-2">
            Drop logo files here or click to browse
          </p>
          <p className="text-sm text-gray-500 mb-4">
            Supported formats: PNG, JPG, JPEG, WebP (max 2MB)
          </p>
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept="image/png,image/jpeg,image/jpg,image/webp"
            onChange={(e) => handleFileSelect(e.target.files)}
            className="hidden"
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Select Files
          </button>
        </div>

        {/* Upload Queue */}
        {uploadItems.length > 0 && (
          <div className="mt-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">
                Upload Queue ({uploadItems.length})
              </h3>
              <div className="flex gap-2">
                <button
                  onClick={uploadAllLogos}
                  className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2"
                >
                  <Upload size={16} />
                  Upload All
                </button>
                <button
                  onClick={clearAll}
                  className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors flex items-center gap-2"
                >
                  <Trash2 size={16} />
                  Clear All
                </button>
              </div>
            </div>

            <div className="space-y-4">
              {uploadItems.map((item, index) => (
                <div key={index} className="border rounded-lg p-4 bg-gray-50">
                  <div className="flex items-start gap-4">
                    {/* Preview */}
                    <div className="w-16 h-16 rounded-lg overflow-hidden bg-gray-200 flex-shrink-0">
                      {item.preview ? (
                        <img 
                          src={item.preview} 
                          alt={`Preview ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <ImageIcon className="text-gray-400" size={24} />
                        </div>
                      )}
                    </div>

                    {/* Info */}
                    <div className="flex-1 space-y-2">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Stock Symbol
                        </label>
                        <input
                          type="text"
                          value={item.symbol}
                          onChange={(e) => updateSymbol(index, e.target.value)}
                          placeholder="e.g., BBCA or BBCA.JK"
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      
                      <div className="text-sm text-gray-600">
                        <p>File: {item.file?.name}</p>
                        <p>Size: {item.file ? `${(item.file.size / 1024).toFixed(1)} KB` : 'N/A'}</p>
                        <p>Type: {item.file?.type}</p>
                      </div>

                      {/* Error Message */}
                      {item.uploadResult?.error && (
                        <div className="text-sm text-red-600 bg-red-50 p-2 rounded">
                          {item.uploadResult.error}
                        </div>
                      )}

                      {/* Success Message */}
                      {item.uploadResult?.success && item.uploadResult.logoUrl && (
                        <div className="text-sm text-green-600 bg-green-50 p-2 rounded">
                          <p>Upload successful!</p>
                          <p className="text-xs break-all">{item.uploadResult.logoUrl}</p>
                        </div>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col items-center gap-2">
                      {getStatusIcon(item)}
                      
                      <button
                        onClick={() => uploadSingleLogo(index)}
                        disabled={item.isUploading || !item.file || !item.symbol}
                        className="px-3 py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Upload
                      </button>
                      
                      <button
                        onClick={() => removeItem(index)}
                        className="p-1 text-red-600 hover:bg-red-50 rounded"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Instructions */}
        <div className="mt-6 p-4 bg-blue-50 rounded-lg">
          <h4 className="font-semibold text-blue-900 mb-2">Instructions:</h4>
          <ol className="text-sm text-blue-800 space-y-1 list-decimal list-inside">
            <li>Upload logo files (PNG, JPG, JPEG, WebP, max 2MB)</li>
            <li>Enter stock symbol (e.g., BBCA or BBCA.JK)</li>
            <li>Click "Upload" for individual files or "Upload All" for batch upload</li>
            <li>Symbols will be automatically normalized to .JK format</li>
            <li>Successful uploads will update the company logo URLs</li>
          </ol>
        </div>
      </div>
    </div>
  );
};

export default AdminLogoUpload;
