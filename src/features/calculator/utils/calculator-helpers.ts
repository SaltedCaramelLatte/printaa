import { PRICING_CONFIG, formatRupiah, formatPriceWithUnit } from '@/config/pricing.config';
import {
  CalculatorState,
  CalculationBreakdown,
  ServiceType,
  PrintMode,
  BindingOption,
} from '../types';

export const SERVICE_LABELS: Record<ServiceType, string> = {
  print: 'Print Dokumen & Berkas',
  photo: 'Cetak Foto Digital',
  binding: 'Penjilidan Dokumen Saja',
  photocopy: 'Fotokopi Dokumen',
};

export const PRINT_MODE_CONFIG: Record<
  PrintMode,
  { title: string; price: number; unit: string; description: string }
> = {
  color: {
    title: PRICING_CONFIG.print.printWarna.name,
    price: PRICING_CONFIG.print.printWarna.price,
    unit: PRICING_CONFIG.print.printWarna.unit,
    description: PRICING_CONFIG.print.printWarna.description,
  },
  bw: {
    title: 'Print Hitam Putih (B/W)',
    price: PRICING_CONFIG.print.printHitamDiAtasSatu.price,
    unit: PRICING_CONFIG.print.printHitamDiAtasSatu.unit,
    description: 'Tarif Rp500/lbr berlaku untuk pesanan di atas 1 lembar',
  },
  image: {
    title: PRICING_CONFIG.print.cetakFullGambar.name,
    price: PRICING_CONFIG.print.cetakFullGambar.price,
    unit: PRICING_CONFIG.print.cetakFullGambar.unit,
    description: PRICING_CONFIG.print.cetakFullGambar.description,
  },
  small_image: {
    title: PRICING_CONFIG.print.gambarKecil.name,
    price: PRICING_CONFIG.print.gambarKecil.price,
    unit: PRICING_CONFIG.print.gambarKecil.unit,
    description: PRICING_CONFIG.print.gambarKecil.description,
  },
};

export const BINDING_CONFIG: Record<
  BindingOption,
  { label: string; price: number; isExact: boolean }
> = {
  none: {
    label: 'Tanpa Jilid (Lembaran Lepas)',
    price: 0,
    isExact: true,
  },
  jilid_warna: {
    label: `${PRICING_CONFIG.print.jilidWarna.name} (Mika + Bufalo)`,
    price: PRICING_CONFIG.print.jilidWarna.price,
    isExact: true,
  },
  spiral: {
    label: 'Jilid Spiral Kawat / Plastik',
    price: 0,
    isExact: false,
  },
  hardcover: {
    label: 'Jilid Hard Cover Skripsi / Tesis',
    price: 0,
    isExact: false,
  },
};

/**
 * Pure calculation engine calculating exact order cost strictly from PRICING_CONFIG
 */
export function calculateOrder(state: CalculatorState): CalculationBreakdown {
  const safeSheets = Math.max(
    state.serviceType === 'photo' ? PRICING_CONFIG.photo.minOrder : 1,
    state.sheetCount
  );
  const safeSets = Math.max(1, state.setCount);
  const totalSheets = safeSheets * safeSets;

  let unitPrice = 0;
  let unitPriceText = '';
  let specSummary = '';
  let printCost = 0;
  let photoCost = 0;
  let editCost = 0;
  let bindingCost = 0;
  let isExactPricing = true;

  if (state.serviceType === 'print') {
    const modeConfig = PRINT_MODE_CONFIG[state.printMode];
    if (state.printMode === 'bw') {
      unitPrice =
        totalSheets > 1
          ? PRICING_CONFIG.print.printHitamDiAtasSatu.price
          : PRICING_CONFIG.print.printWarna.price;
      unitPriceText = formatPriceWithUnit(
        unitPrice,
        PRICING_CONFIG.print.printHitamDiAtasSatu.unit
      );
    } else {
      unitPrice = modeConfig.price;
      unitPriceText = formatPriceWithUnit(modeConfig.price, modeConfig.unit);
    }
    specSummary = `Kertas ${state.paperSize} • ${modeConfig.title}`;
    printCost = totalSheets * unitPrice;

    if (state.withEdit) {
      editCost = totalSheets * PRICING_CONFIG.print.edit.price;
    }

    if (state.bindingType === 'jilid_warna') {
      bindingCost = safeSets * PRICING_CONFIG.print.jilidWarna.price;
    } else if (state.bindingType !== 'none') {
      isExactPricing = false;
    }
  } else if (state.serviceType === 'photo') {
    const photoItem = PRICING_CONFIG.photo.items[state.photoSize];
    unitPrice = photoItem.price;
    unitPriceText = formatPriceWithUnit(photoItem.price, photoItem.unit);
    specSummary = `${photoItem.name} (${photoItem.size})`;
    photoCost = totalSheets * unitPrice;
  } else if (state.serviceType === 'binding') {
    specSummary = BINDING_CONFIG[state.bindingType].label;
    if (state.bindingType === 'jilid_warna') {
      unitPrice = PRICING_CONFIG.print.jilidWarna.price;
      unitPriceText = formatPriceWithUnit(unitPrice, PRICING_CONFIG.print.jilidWarna.unit);
      bindingCost = safeSets * unitPrice;
    } else {
      isExactPricing = false;
      unitPriceText = 'Konsultasi WA';
    }
  } else {
    // photocopy
    specSummary = `Kertas ${state.paperSize}`;
    isExactPricing = false;
    unitPriceText = 'Konsultasi WA';
  }

  const grandTotal = printCost + photoCost + editCost + bindingCost;
  const isPhotoBelowMin =
    state.serviceType === 'photo' && state.sheetCount < PRICING_CONFIG.photo.minOrder;

  return {
    serviceName: SERVICE_LABELS[state.serviceType],
    specSummary,
    unitPrice,
    unitPriceText,
    sheetCount: safeSheets,
    setCount: safeSets,
    totalSheets,
    printCost,
    photoCost,
    editCost,
    bindingCost,
    grandTotal,
    isExactPricing,
    isPhotoBelowMin,
  };
}

/**
 * Construct pre-filled WhatsApp message URL
 */
export function generateWhatsAppOrderUrl(
  state: CalculatorState,
  breakdown: CalculationBreakdown,
  whatsappNumber: string,
  siteName: string
): string {
  let msg = `Halo ${siteName}, saya ingin memesan cetak dengan rincian berikut:\n\n`;
  msg += `📄 *Layanan*: ${breakdown.serviceName}\n`;
  msg += `📐 *Spesifikasi*: ${breakdown.specSummary}\n`;
  msg += `💵 *Tarif Satuan*: ${breakdown.unitPriceText}\n`;
  msg += `📑 *Jumlah Pesanan*: ${breakdown.sheetCount} lembar × ${breakdown.setCount} set (Total: ${breakdown.totalSheets} lembar)\n`;

  if (state.serviceType === 'print' && state.withEdit) {
    msg += `✏️ *Jasa Edit Dokumen*: Ya (${formatPriceWithUnit(PRICING_CONFIG.print.edit.price, PRICING_CONFIG.print.edit.unit)})\n`;
  }

  if (state.bindingType !== 'none') {
    msg += `📚 *Penjilidan*: ${BINDING_CONFIG[state.bindingType].label}\n`;
  }

  msg += `\n📊 *Rincian Estimasi Biaya*:\n`;
  if (breakdown.printCost > 0) {
    msg += `• Biaya Cetak: ${formatRupiah(breakdown.printCost)}\n`;
  }
  if (breakdown.photoCost > 0) {
    msg += `• Biaya Cetak Foto: ${formatRupiah(breakdown.photoCost)}\n`;
  }
  if (breakdown.editCost > 0) {
    msg += `• Biaya Jasa Edit: ${formatRupiah(breakdown.editCost)}\n`;
  }
  if (breakdown.bindingCost > 0) {
    msg += `• Biaya Penjilidan: ${formatRupiah(breakdown.bindingCost)}\n`;
  }

  if (breakdown.isExactPricing && breakdown.grandTotal > 0) {
    msg += `💰 *Total Estimasi Resmi*: ${formatRupiah(breakdown.grandTotal)}\n`;
  } else {
    msg += `💰 *Total Biaya*: Mohon konfirmasi total resmi dari admin.\n`;
  }

  if (state.notes.trim()) {
    msg += `\n📝 *Catatan Tambahan*: ${state.notes.trim()}\n`;
  }

  msg += `\nMohon dicek dan konfirmasi ketersediaannya. Berkas/file akan saya kirimkan di chat ini. Terima kasih!`;

  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`;
}
