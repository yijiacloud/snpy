import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useScanHistory, type ScanHistoryItem } from '@/hooks/use-scan-history';
import { copyToClipboard } from '@/lib/url-parser';
import { useToast } from '@/hooks/use-toast';

export default function HistorySection() {
  const { history, clearHistory, hasHistory } = useScanHistory();
  const { toast } = useToast();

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

  const handleClearHistory = () => {
    clearHistory();
    toast({
      title: "历史已清空",
      description: "扫描历史记录已全部删除",
    });
  };

  const formatTimestamp = (timestamp: number): string => {
    const date = new Date(timestamp);
    return date.toLocaleString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getStatusBadge = (item: ScanHistoryItem) => {
    return (
      <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
        成功
      </span>
    );
  };

  return (
    <Card className="bg-white rounded-xl shadow-sm border border-gray-200">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">扫描历史</h3>
          {hasHistory && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleClearHistory}
              className="text-sm text-gray-500 hover:text-gray-700"
            >
              <i className="fas fa-trash mr-1" />
              清空历史
            </Button>
          )}
        </div>
        
        {hasHistory ? (
          <div className="space-y-3">
            {history.map((item) => (
              <div
                key={item.id}
                className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <span className="text-sm font-medium text-gray-900">
                        {formatTimestamp(item.timestamp)}
                      </span>
                      {getStatusBadge(item)}
                    </div>
                    <p className="text-sm text-gray-600 mb-1">
                      转换结果：
                      <code className="bg-gray-100 px-2 py-1 rounded text-green-700 ml-1">
                        {item.convertedResult}
                      </code>
                    </p>
                    <p className="text-xs text-gray-500 truncate">
                      {item.originalUrl}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleCopy(item.convertedResult, '转换结果')}
                    className="text-gray-400 hover:text-gray-600 p-2"
                  >
                    <i className="fas fa-copy" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500">
            <i className="fas fa-history text-3xl mb-3" />
            <p>暂无扫描历史</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
