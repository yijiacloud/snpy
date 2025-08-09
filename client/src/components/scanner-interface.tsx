import { useState, useRef, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { qrScanner, type QRScanResult } from '@/lib/qr-scanner';
import { parseAndConvertUrl, type ParsedResult } from '@/lib/url-parser';

interface ScannerInterfaceProps {
  onScanResult: (result: ParsedResult) => void;
  onScanError: (error: string) => void;
}

export default function ScannerInterface({ onScanResult, onScanError }: ScannerInterfaceProps) {
  const [activeTab, setActiveTab] = useState<'camera' | 'upload'>('camera');
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  // Cleanup camera on unmount
  useEffect(() => {
    return () => {
      if (isCameraActive) {
        stopCamera();
      }
    };
  }, [isCameraActive]);

  const startCamera = async () => {
    if (!videoRef.current) return;

    try {
      setIsScanning(true);
      await qrScanner.startCameraScanning(
        videoRef.current,
        handleScanResult,
        handleScanError
      );
      setIsCameraActive(true);
      toast({
        title: "摄像头已启动",
        description: "请将二维码对准扫描区域",
      });
    } catch (error) {
      handleScanError(new Error('摄像头启动失败'));
      setIsScanning(false);
    }
  };

  const stopCamera = () => {
    qrScanner.stopScanning();
    setIsCameraActive(false);
    setIsScanning(false);
    toast({
      title: "扫描已停止",
      description: "摄像头已关闭",
    });
  };

  const handleScanResult = (result: QRScanResult) => {
    const parsedResult = parseAndConvertUrl(result.text);
    setIsScanning(false);
    
    if (parsedResult.isValid) {
      onScanResult(parsedResult);
      toast({
        title: "扫描成功",
        description: "二维码已成功解析",
      });
    } else {
      onScanError(parsedResult.errorMessage || '扫描失败');
    }
  };

  const handleScanError = (error: Error) => {
    setIsScanning(false);
    onScanError(error.message);
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      onScanError('请选择有效的图片文件');
      return;
    }

    // Validate file size (10MB max)
    if (file.size > 10 * 1024 * 1024) {
      onScanError('文件大小不能超过10MB');
      return;
    }

    setSelectedFile(file);
    setIsScanning(true);

    try {
      await qrScanner.scanFromFile(file, handleScanResult, handleScanError);
    } catch (error) {
      handleScanError(new Error('图片扫描失败'));
    }
  };

  const removeFile = () => {
    setSelectedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <Card className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <CardContent className="p-6">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">开始扫描二维码</h2>
          <p className="text-gray-600">选择扫描方式，支持摄像头实时扫描或上传图片</p>
        </div>

        {/* Scanner Tabs */}
        <div className="flex bg-gray-100 rounded-lg p-1 mb-6">
          <Button
            variant={activeTab === 'camera' ? 'default' : 'ghost'}
            className={`flex-1 py-3 px-4 rounded-md text-sm font-medium transition-all ${
              activeTab === 'camera'
                ? 'bg-white text-primary shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
            onClick={() => setActiveTab('camera')}
          >
            <i className="fas fa-camera mr-2" />
            摄像头扫描
          </Button>
          <Button
            variant={activeTab === 'upload' ? 'default' : 'ghost'}
            className={`flex-1 py-3 px-4 rounded-md text-sm font-medium transition-all ${
              activeTab === 'upload'
                ? 'bg-white text-primary shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
            onClick={() => setActiveTab('upload')}
          >
            <i className="fas fa-upload mr-2" />
            上传图片
          </Button>
        </div>

        {/* Camera Scanner */}
        {activeTab === 'camera' && (
          <div className="scanner-content">
            <div className="qr-scanner-container mb-4">
              {isCameraActive ? (
                <>
                  <video
                    ref={videoRef}
                    className="qr-scanner-video"
                    autoPlay
                    playsInline
                    muted
                  />
                  <div className="qr-scanner-overlay">
                    <div className="qr-scanner-corner top-left" />
                    <div className="qr-scanner-corner top-right" />
                    <div className="qr-scanner-corner bottom-left" />
                    <div className="qr-scanner-corner bottom-right" />
                  </div>
                </>
              ) : (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-white">
                    <div className="w-20 h-20 border-4 border-white border-opacity-30 rounded-lg flex items-center justify-center mb-4 mx-auto">
                      <i className="fas fa-camera text-3xl text-white text-opacity-70" />
                    </div>
                    <p className="text-lg font-medium mb-2">准备启动摄像头</p>
                    <p className="text-sm text-white text-opacity-80">点击下方按钮开始扫描</p>
                  </div>
                </div>
              )}
            </div>

            {/* Camera Controls */}
            <div className="flex justify-center space-x-4">
              {!isCameraActive ? (
                <Button
                  onClick={startCamera}
                  disabled={isScanning}
                  className="bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                >
                  <i className="fas fa-play mr-2" />
                  {isScanning ? '启动中...' : '启动摄像头'}
                </Button>
              ) : (
                <Button
                  onClick={stopCamera}
                  variant="secondary"
                  className="bg-gray-200 text-gray-700 px-6 py-3 rounded-lg font-medium hover:bg-gray-300 transition-colors"
                >
                  <i className="fas fa-stop mr-2" />
                  停止扫描
                </Button>
              )}
            </div>
          </div>
        )}

        {/* File Upload Scanner */}
        {activeTab === 'upload' && (
          <div className="scanner-content">
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-primary transition-colors">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-cloud-upload-alt text-2xl text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">上传包含二维码的图片</h3>
              <p className="text-gray-600 mb-4">支持 JPG、PNG、WebP 格式，最大 10MB</p>
              <label className="bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors cursor-pointer inline-flex items-center space-x-2">
                <i className="fas fa-folder-open" />
                <span>{isScanning ? '扫描中...' : '选择图片'}</span>
                <input
                  ref={fileInputRef}
                  type="file"
                  className="hidden"
                  accept="image/*"
                  onChange={handleFileUpload}
                  disabled={isScanning}
                />
              </label>
            </div>

            {/* Upload Preview */}
            {selectedFile && (
              <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-gray-200 rounded-lg flex-shrink-0 flex items-center justify-center">
                    <i className="fas fa-image text-gray-400 text-xl" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{selectedFile.name}</p>
                    <p className="text-sm text-gray-500">{formatFileSize(selectedFile.size)}</p>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={removeFile}
                    className="text-red-500 hover:text-red-700 p-2"
                  >
                    <i className="fas fa-trash" />
                  </Button>
                </div>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
