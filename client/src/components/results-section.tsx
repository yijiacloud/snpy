import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { copyToClipboard, type ParsedResult } from '@/lib/url-parser';
import { useToast } from '@/hooks/use-toast';

interface ResultsSectionProps {
  result: ParsedResult | null;
  error: string | null;
}

export default function ResultsSection({ result, error }: ResultsSectionProps) {
  const { toast } = useToast();

  if (!result && !error) {
    return null;
  }

  const handleCopy = async (text: string, label: string) => {
    const success = await copyToClipboard(text);
    if (success) {
      toast({
        title: "复制成功",
        description: `${label}已复制到剪贴板`,
      });
    } else {
      toast({
        title: "复制失败",
        description: "请手动复制内容",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="space-y-4">
      {/* Success Result Card */}
      {result && result.isValid && (
        <Card className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="border-l-4 border-secondary">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-4 flex-1">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <i className="fas fa-check-circle text-secondary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">扫描成功</h3>
                    
                    {/* Original URL */}
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-gray-700 mb-2">原始URL：</label>
                      <div className="bg-gray-50 rounded-lg p-3 flex items-center justify-between">
                        <code className="text-sm text-gray-900 break-all flex-1">
                          {result.originalUrl}
                        </code>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleCopy(result.originalUrl, '原始URL')}
                          className="ml-3 text-gray-500 hover:text-gray-700 p-1"
                        >
                          <i className="fas fa-copy" />
                        </Button>
                      </div>
                    </div>

                    {/* Extracted SN */}
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-gray-700 mb-2">提取的SN参数：</label>
                      <div className="bg-gray-50 rounded-lg p-3 flex items-center justify-between">
                        <code className="text-sm text-gray-900">{result.extractedSn}</code>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleCopy(result.extractedSn, 'SN参数')}
                          className="ml-3 text-gray-500 hover:text-gray-700 p-1"
                        >
                          <i className="fas fa-copy" />
                        </Button>
                      </div>
                    </div>

                    {/* Converted Result */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">转换结果（106+后六位）：</label>
                      <div className="bg-green-50 border border-green-200 rounded-lg p-3 flex items-center justify-between">
                        <code className="text-lg font-semibold text-green-800">{result.convertedResult}</code>
                        <Button
                          onClick={() => handleCopy(result.convertedResult, '转换结果')}
                          className="ml-3 bg-secondary text-white px-4 py-2 rounded-md hover:bg-green-600 transition-colors"
                        >
                          <i className="fas fa-copy mr-2" />
                          复制
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </div>
        </Card>
      )}

      {/* Error Result Card */}
      {(error || (result && !result.isValid)) && (
        <Card className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="border-l-4 border-red-500">
            <CardContent className="p-6">
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <i className="fas fa-exclamation-triangle text-red-500" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">扫描失败</h3>
                  <p className="text-red-600 mb-4">
                    {error || result?.errorMessage || '未找到有效的二维码或URL格式不正确'}
                  </p>
                  <div className="bg-red-50 rounded-lg p-3">
                    <p className="text-sm text-red-800">
                      <strong>请确保：</strong><br />
                      • 二维码清晰可见<br />
                      • URL格式为：https://baodian.tal.com/mbxpp/#/downloadApp?sn=xxxxxxxxx<br />
                      • 包含有效的sn参数
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </div>
        </Card>
      )}
    </div>
  );
}
