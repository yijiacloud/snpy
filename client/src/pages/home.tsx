import { useState } from 'react';
import ScannerInterface from '@/components/scanner-interface';
import ResultsSection from '@/components/results-section';
import HistorySection from '@/components/history-section';
import InstructionsCard from '@/components/instructions-card';
import { useScanHistory } from '@/hooks/use-scan-history';
import type { ParsedResult } from '@/lib/url-parser';

export default function Home() {
  const [scanResult, setScanResult] = useState<ParsedResult | null>(null);
  const [scanError, setScanError] = useState<string | null>(null);
  const { addToHistory } = useScanHistory();

  const handleScanResult = (result: ParsedResult) => {
    setScanResult(result);
    setScanError(null);
    
    if (result.isValid) {
      addToHistory({
        originalUrl: result.originalUrl,
        extractedSn: result.extractedSn,
        convertedResult: result.convertedResult,
        timestamp: Date.now(),
      });
    }
  };

  const handleScanError = (error: string) => {
    setScanError(error);
    setScanResult(null);
  };

  return (
    <>
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <i className="fas fa-qrcode text-white text-xl" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">二维码扫描器</h1>
                <p className="text-sm text-gray-500">QR Code Scanner</p>
              </div>
            </div>
            <button className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100">
              <i className="fas fa-bars" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-6 space-y-6">
        {/* Scanner Interface */}
        <ScannerInterface 
          onScanResult={handleScanResult}
          onScanError={handleScanError}
        />

        {/* Instructions */}
        <InstructionsCard />

        {/* Results */}
        <ResultsSection 
          result={scanResult}
          error={scanError}
        />

        {/* History */}
        <HistorySection />
      </main>
    </>
  );
}
