import { Card, CardContent } from '@/components/ui/card';

export default function InstructionsCard() {
  return (
    <Card className="bg-white rounded-xl shadow-sm border border-gray-200">
      <CardContent className="p-6">
        <div className="flex items-start space-x-4">
          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
            <i className="fas fa-info-circle text-primary" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">使用说明</h3>
            <ul className="space-y-2 text-gray-600">
              <li className="flex items-start space-x-2">
                <span className="text-primary font-medium">1.</span>
                <span>扫描二维码获取包含sn参数的URL链接</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-primary font-medium">2.</span>
                <span>系统将自动解析URL中的sn参数值</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-primary font-medium">3.</span>
                <span>将sn参数的后六位转换为106xxxxxx格式</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-primary font-medium">4.</span>
                <span>支持格式：https://baodian.tal.com/mbxpp/#/downloadApp?sn=xxxxxxxxx</span>
              </li>
            </ul>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
