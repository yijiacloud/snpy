export interface ParsedResult {
  isValid: boolean;
  originalUrl: string;
  extractedSn: string;
  convertedResult: string;
  errorMessage?: string;
}

export function parseAndConvertUrl(url: string): ParsedResult {
  const result: ParsedResult = {
    isValid: false,
    originalUrl: url,
    extractedSn: '',
    convertedResult: ''
  };

  try {
    // Check if URL matches the expected format
    const expectedPattern = /^https:\/\/baodian\.tal\.com\/mbxpp\/#\/downloadApp\?sn=([a-zA-Z0-9]+)$/;
    const match = url.match(expectedPattern);

    if (!match) {
      result.errorMessage = 'URL格式不正确，请确保格式为：https://baodian.tal.com/mbxpp/#/downloadApp?sn=xxxxxxxxx';
      return result;
    }

    const snValue = match[1];
    result.extractedSn = snValue;

    // Check if sn has at least 6 characters
    if (snValue.length < 6) {
      result.errorMessage = 'SN参数长度不足，至少需要6位字符';
      return result;
    }

    // Extract last 6 characters and convert
    const lastSixDigits = snValue.slice(-6);
    result.convertedResult = `106${lastSixDigits}`;
    result.isValid = true;

    return result;
  } catch (error) {
    result.errorMessage = 'URL解析失败，请检查格式是否正确';
    return result;
  }
}

export function copyToClipboard(text: string): Promise<boolean> {
  return new Promise((resolve) => {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text)
        .then(() => resolve(true))
        .catch(() => resolve(false));
    } else {
      // Fallback for older browsers
      try {
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed';
        textArea.style.opacity = '0';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        const successful = document.execCommand('copy');
        document.body.removeChild(textArea);
        resolve(successful);
      } catch (error) {
        resolve(false);
      }
    }
  });
}
