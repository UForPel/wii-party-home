declare module 'qrcode-generator' {
  interface QRCode {
    addData(data: string, mode?: 'Numeric' | 'Alphanumeric' | 'Byte' | 'Kanji'): void;
    make(): void;
    createSvgTag(cellSize?: number, margin?: number): string;
  }
  const qrcode: (typeNumber: 0, errorCorrectionLevel: 'L' | 'M' | 'Q' | 'H') => QRCode;
  export default qrcode;
}
