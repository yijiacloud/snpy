import { BrowserQRCodeReader } from '@zxing/library';

export interface QRScanResult {
  text: string;
  timestamp: number;
}

export class QRScanner {
  private codeReader: BrowserQRCodeReader;
  private videoElement: HTMLVideoElement | null = null;
  private isScanning = false;

  constructor() {
    this.codeReader = new BrowserQRCodeReader();
  }

  async startCameraScanning(
    videoElement: HTMLVideoElement,
    onResult: (result: QRScanResult) => void,
    onError: (error: Error) => void
  ): Promise<void> {
    try {
      this.videoElement = videoElement;
      this.isScanning = true;

      const stream = await navigator.mediaDevices.getUserMedia({
        video: { 
          facingMode: 'environment',
          width: { ideal: 1280 },
          height: { ideal: 720 }
        }
      });

      videoElement.srcObject = stream;
      videoElement.play();

      // Start scanning
      this.scanFromVideo(videoElement, onResult, onError);
    } catch (error) {
      onError(new Error('无法访问摄像头，请检查权限设置'));
    }
  }

  private async scanFromVideo(
    videoElement: HTMLVideoElement,
    onResult: (result: QRScanResult) => void,
    onError: (error: Error) => void
  ): Promise<void> {
    const scanFrame = async () => {
      if (!this.isScanning) return;

      try {
        const result = await this.codeReader.decodeFromVideoDevice(undefined, videoElement);
        if (result) {
          onResult({
            text: result.getText(),
            timestamp: Date.now()
          });
          return; // Stop scanning on successful result
        }
      } catch (error) {
        // Continue scanning if no QR code found
      }

      // Continue scanning
      if (this.isScanning) {
        setTimeout(scanFrame, 100);
      }
    };

    scanFrame();
  }

  async scanFromFile(
    file: File,
    onResult: (result: QRScanResult) => void,
    onError: (error: Error) => void
  ): Promise<void> {
    try {
      const imageUrl = URL.createObjectURL(file);
      const img = new Image();
      
      img.onload = async () => {
        try {
          const result = await this.codeReader.decodeFromImageUrl(imageUrl);
          onResult({
            text: result.getText(),
            timestamp: Date.now()
          });
        } catch (error) {
          onError(new Error('图片中未找到有效的二维码'));
        } finally {
          URL.revokeObjectURL(imageUrl);
        }
      };
      
      img.onerror = () => {
        onError(new Error('无法加载图片文件'));
        URL.revokeObjectURL(imageUrl);
      };
      
      img.src = imageUrl;
    } catch (error) {
      onError(new Error('文件处理失败'));
    }
  }

  stopScanning(): void {
    this.isScanning = false;
    
    if (this.videoElement?.srcObject) {
      const stream = this.videoElement.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
      this.videoElement.srcObject = null;
    }
  }

  async getAvailableDevices(): Promise<MediaDeviceInfo[]> {
    try {
      const devices = await navigator.mediaDevices.enumerateDevices();
      return devices.filter(device => device.kind === 'videoinput');
    } catch (error) {
      return [];
    }
  }
}

export const qrScanner = new QRScanner();
