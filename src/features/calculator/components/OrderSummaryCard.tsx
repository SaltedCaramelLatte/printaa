'use client';

import React from 'react';
import Link from 'next/link';
import { Send, HelpCircle, PhoneCall } from 'lucide-react';
import { SITE_CONFIG } from '@/config/site.config';
import { ROUTES } from '@/config/navigation.config';
import { formatRupiah } from '@/config/pricing.config';
import { CalculatorState, CalculationBreakdown } from '../types';
import { generateWhatsAppOrderUrl } from '../utils/calculator-helpers';

interface OrderSummaryCardProps {
  state: CalculatorState;
  breakdown: CalculationBreakdown;
}

export function OrderSummaryCard({ state, breakdown }: OrderSummaryCardProps): JSX.Element {
  const whatsappUrl = generateWhatsAppOrderUrl(
    state,
    breakdown,
    SITE_CONFIG.whatsappNumber,
    SITE_CONFIG.name
  );

  return (
    <div className="sticky top-28 space-y-6">
      <div className="bg-white rounded-3xl border border-gray-200/90 p-6 sm:p-8 shadow-sm">
        {/* Header Summary */}
        <div className="flex items-center justify-between pb-4 border-b border-gray-100">
          <h2 className="text-lg font-extrabold text-gray-900 tracking-tight">Rincian Pesanan</h2>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200/80">
            Tarif Resmi Print AA
          </span>
        </div>

        {/* Itemized Breakdown */}
        <div className="py-5 space-y-3.5 text-sm">
          <div className="flex justify-between items-start gap-4">
            <span className="text-gray-500 font-normal shrink-0">Layanan:</span>
            <span className="font-semibold text-gray-900 text-right">{breakdown.serviceName}</span>
          </div>

          <div className="flex justify-between items-start gap-4">
            <span className="text-gray-500 font-normal shrink-0">Spesifikasi:</span>
            <span className="font-semibold text-gray-900 text-right">{breakdown.specSummary}</span>
          </div>

          <div className="flex justify-between items-center gap-4">
            <span className="text-gray-500 font-normal shrink-0">Tarif Satuan:</span>
            <span className="font-semibold text-emerald-700">{breakdown.unitPriceText}</span>
          </div>

          <div className="flex justify-between items-center gap-4">
            <span className="text-gray-500 font-normal shrink-0">Volume Cetak:</span>
            <span className="font-bold text-gray-900">
              {breakdown.sheetCount} lbr × {breakdown.setCount} set ({breakdown.totalSheets} lbr)
            </span>
          </div>

          {state.serviceType === 'print' && state.withEdit && (
            <div className="flex justify-between items-center gap-4">
              <span className="text-gray-500 font-normal shrink-0">Jasa Edit Dokumen:</span>
              <span className="font-semibold text-gray-900">{formatRupiah(breakdown.editCost)}</span>
            </div>
          )}

          {breakdown.bindingCost > 0 && (
            <div className="flex justify-between items-center gap-4">
              <span className="text-gray-500 font-normal shrink-0">Biaya Penjilidan:</span>
              <span className="font-semibold text-gray-900">{formatRupiah(breakdown.bindingCost)}</span>
            </div>
          )}

          {/* Grand Total Box */}
          <div className="pt-4 mt-2 border-t border-gray-100">
            <div className="flex items-baseline justify-between mb-1">
              <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Total Estimasi Resmi:
              </span>
              <span className="text-2xl sm:text-3xl font-extrabold text-emerald-700 tracking-tight">
                {breakdown.isExactPricing && breakdown.grandTotal > 0
                  ? formatRupiah(breakdown.grandTotal)
                  : 'Konfirmasi WA'}
              </span>
            </div>
            {breakdown.isExactPricing ? (
              <p className="text-[11px] text-gray-400 text-right font-normal">
                Dihitung otomatis dari konfigurasi harga resmi
              </p>
            ) : (
              <p className="text-[11px] text-amber-600 text-right font-medium">
                Tarif disesuaikan dengan volume & format berkas
              </p>
            )}
          </div>
        </div>

        {/* WhatsApp Action Section */}
        <div className="pt-5 border-t border-gray-100">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-4 px-6 rounded-2xl bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-bold text-base flex items-center justify-center gap-2.5 shadow-lg shadow-emerald-600/20 hover:scale-[1.01] active:scale-[0.98] transition-all"
          >
            <Send className="w-5 h-5 shrink-0" />
            <span>Pesan via WhatsApp</span>
          </a>

          <div className="mt-3.5 space-y-1.5 text-center">
            <p className="text-xs text-gray-500 font-normal leading-relaxed">
              Tombol ini akan membuka WhatsApp dan menyiapkan draf rincian pesanan. Anda dapat mengecek kembali dan menekan tombol <strong>Kirim</strong> sendiri di WhatsApp.
            </p>
            <p className="text-[11px] text-gray-400 flex items-center justify-center gap-1">
              <PhoneCall className="w-3 h-3 text-emerald-600" />
              Nomor Resmi: +{SITE_CONFIG.whatsappNumber}
            </p>
          </div>
        </div>
      </div>

      {/* Help & Catalog Link */}
      <div className="p-5 rounded-2xl bg-white border border-gray-200/80 text-xs text-gray-600 space-y-2">
        <div className="font-bold text-gray-900 flex items-center gap-1.5 text-sm">
          <HelpCircle className="w-4 h-4 text-primary-600 shrink-0" />
          Daftar Lengkap Layanan & Spesifikasi
        </div>
        <p className="leading-relaxed font-normal">
          Ingin melihat daftar harga pas foto, dokumen, dan penjilidan lengkap? Buka{' '}
          <Link href={ROUTES.services} className="text-primary-600 hover:underline font-semibold">
            Katalog Layanan & Daftar Harga Resmi
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
