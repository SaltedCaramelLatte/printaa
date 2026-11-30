import { PRICING_CONFIG } from '@/config/pricing.config';

export type ServiceType = 'print' | 'photo' | 'binding' | 'photocopy';
export type PrintMode = 'bw' | 'color' | 'image' | 'small_image';
export type PhotoSizeKey = keyof typeof PRICING_CONFIG.photo.items;
export type BindingOption = 'none' | 'jilid_warna' | 'spiral' | 'hardcover';
export type PaperSize = 'A4' | 'F4';

export interface CalculatorState {
  serviceType: ServiceType;
  paperSize: PaperSize;
  printMode: PrintMode;
  photoSize: PhotoSizeKey;
  withEdit: boolean;
  sheetCount: number;
  setCount: number;
  bindingType: BindingOption;
  notes: string;
}

export interface CalculationBreakdown {
  serviceName: string;
  specSummary: string;
  unitPrice: number;
  unitPriceText: string;
  sheetCount: number;
  setCount: number;
  totalSheets: number;
  printCost: number;
  photoCost: number;
  editCost: number;
  bindingCost: number;
  grandTotal: number;
  isExactPricing: boolean;
  isPhotoBelowMin: boolean;
}
