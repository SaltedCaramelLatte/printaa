'use client';

import React, { useState } from 'react';
import {
  Printer,
  Copy,
  BookOpen,
  Sparkles,
  CheckCircle2,
  RotateCcw,
  AlertCircle,
} from 'lucide-react';
import { PRICING_CONFIG, formatPriceWithUnit } from '@/config/pricing.config';
import {
  CalculatorState,
  ServiceType,
  PrintMode,
  PhotoSizeKey,
  BindingOption,
  PaperSize,
} from '../types';
import {
  PRINT_MODE_CONFIG,
  calculateOrder,
} from '../utils/calculator-helpers';
import { OrderSummaryCard } from './OrderSummaryCard';

export function CalculatorSection(): JSX.Element {
  const [state, setState] = useState<CalculatorState>({
    serviceType: 'print',
    paperSize: 'A4',
    printMode: 'color',
    photoSize: 'foto3x4',
    withEdit: false,
    sheetCount: 10,
    setCount: 1,
    bindingType: 'none',
    notes: '',
  });

  const breakdown = calculateOrder(state);

  const resetForm = (): void => {
    setState({
      serviceType: 'print',
      paperSize: 'A4',
      printMode: 'color',
      photoSize: 'foto3x4',
      withEdit: false,
      sheetCount: 10,
      setCount: 1,
      bindingType: 'none',
      notes: '',
    });
  };

  const handleServiceChange = (serviceType: ServiceType): void => {
    setState((prev) => ({
      ...prev,
      serviceType,
      sheetCount:
        serviceType === 'photo'
          ? Math.max(PRICING_CONFIG.photo.minOrder, prev.sheetCount)
          : prev.sheetCount < 1
          ? 10
          : prev.sheetCount,
    }));
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Interactive Form Panel */}
      <div className="lg:col-span-7 bg-white rounded-3xl border border-gray-200/80 p-6 sm:p-8 shadow-sm space-y-8">
        {/* Step 1: Jenis Layanan */}
        <div>
          <label className="block text-xs font-semibold text-gray-900 uppercase tracking-wider mb-3">
            1. Pilih Jenis Layanan
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <button
              type="button"
              onClick={() => handleServiceChange('print')}
              className={`p-3.5 rounded-2xl border text-center transition-all ${
                state.serviceType === 'print'
                  ? 'border-primary-600 bg-primary-50/80 text-primary-900 font-semibold ring-2 ring-primary-500/20 shadow-sm'
                  : 'border-gray-200 hover:border-gray-300 text-gray-700 bg-white font-medium'
              }`}
            >
              <Printer className="w-5 h-5 mx-auto mb-1.5 text-primary-600" />
              <span className="text-xs block">Print Dokumen</span>
            </button>

            <button
              type="button"
              onClick={() => handleServiceChange('photo')}
              className={`p-3.5 rounded-2xl border text-center transition-all ${
                state.serviceType === 'photo'
                  ? 'border-primary-600 bg-primary-50/80 text-primary-900 font-semibold ring-2 ring-primary-500/20 shadow-sm'
                  : 'border-gray-200 hover:border-gray-300 text-gray-700 bg-white font-medium'
              }`}
            >
              <Sparkles className="w-5 h-5 mx-auto mb-1.5 text-primary-600" />
              <span className="text-xs block">Cetak Foto</span>
            </button>

            <button
              type="button"
              onClick={() => handleServiceChange('binding')}
              className={`p-3.5 rounded-2xl border text-center transition-all ${
                state.serviceType === 'binding'
                  ? 'border-primary-600 bg-primary-50/80 text-primary-900 font-semibold ring-2 ring-primary-500/20 shadow-sm'
                  : 'border-gray-200 hover:border-gray-300 text-gray-700 bg-white font-medium'
              }`}
            >
              <BookOpen className="w-5 h-5 mx-auto mb-1.5 text-primary-600" />
              <span className="text-xs block">Jilid Saja</span>
            </button>

            <button
              type="button"
              onClick={() => handleServiceChange('photocopy')}
              className={`p-3.5 rounded-2xl border text-center transition-all ${
                state.serviceType === 'photocopy'
                  ? 'border-primary-600 bg-primary-50/80 text-primary-900 font-semibold ring-2 ring-primary-500/20 shadow-sm'
                  : 'border-gray-200 hover:border-gray-300 text-gray-700 bg-white font-medium'
              }`}
            >
              <Copy className="w-5 h-5 mx-auto mb-1.5 text-primary-600" />
              <span className="text-xs block">Fotokopi</span>
            </button>
          </div>
        </div>

        {/* SUB-FORM: PRINT DOKUMEN */}
        {state.serviceType === 'print' && (
          <>
            {/* Step 2: Ukuran Kertas */}
            <div>
              <label className="block text-xs font-semibold text-gray-900 uppercase tracking-wider mb-3">
                2. Ukuran Kertas
              </label>
              <div className="grid grid-cols-2 gap-3">
                {(['A4', 'F4'] as PaperSize[]).map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setState((prev) => ({ ...prev, paperSize: size }))}
                    className={`py-3 px-4 rounded-xl border text-sm transition-all ${
                      state.paperSize === size
                        ? 'border-primary-600 bg-primary-50 text-primary-900 font-bold'
                        : 'border-gray-200 hover:border-gray-300 text-gray-700 bg-white font-medium'
                    }`}
                  >
                    Kertas {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Mode Cetak & Tarif Resmi */}
            <div>
              <label className="block text-xs font-semibold text-gray-900 uppercase tracking-wider mb-3">
                3. Mode Cetak & Tarif Resmi
              </label>
              <div className="space-y-2.5">
                {(['color', 'bw', 'image', 'small_image'] as PrintMode[]).map((mode) => {
                  const conf = PRINT_MODE_CONFIG[mode];
                  const isSelected = state.printMode === mode;
                  const priceDisplay =
                    mode === 'bw'
                      ? `${formatPriceWithUnit(PRICING_CONFIG.print.printHitamDiAtasSatu.price, PRICING_CONFIG.print.printHitamDiAtasSatu.unit)} (>1 lbr)`
                      : formatPriceWithUnit(conf.price, conf.unit);

                  return (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setState((prev) => ({ ...prev, printMode: mode }))}
                      className={`w-full p-3.5 rounded-xl border text-left flex items-center justify-between transition-all ${
                        isSelected
                          ? 'border-primary-600 bg-primary-50/70 text-primary-900 font-semibold ring-1 ring-primary-500/20'
                          : 'border-gray-200 hover:border-gray-300 text-gray-700 bg-white font-medium'
                      }`}
                    >
                      <div>
                        <span className="text-sm block">{conf.title}</span>
                        <span className="text-xs text-emerald-700 font-bold">{priceDisplay}</span>
                      </div>
                      {isSelected && <CheckCircle2 className="w-5 h-5 text-primary-600 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3b: Opsi Edit Dokumen */}
            <div>
              <label
                onClick={() => setState((prev) => ({ ...prev, withEdit: !prev.withEdit }))}
                className={`p-3.5 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                  state.withEdit
                    ? 'border-primary-600 bg-primary-50/70 text-primary-900'
                    : 'border-gray-200 hover:border-gray-300 bg-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={state.withEdit}
                    onChange={(e) => setState((prev) => ({ ...prev, withEdit: e.target.checked }))}
                    className="w-4 h-4 rounded text-primary-600 focus:ring-primary-500"
                  />
                  <div>
                    <span className="text-sm font-semibold block">{PRICING_CONFIG.print.edit.name}</span>
                    <span className="text-xs text-gray-500 font-normal">
                      Bantuan tata letak & perapian margin ({formatPriceWithUnit(PRICING_CONFIG.print.edit.price, PRICING_CONFIG.print.edit.unit)})
                    </span>
                  </div>
                </div>
                <span className="text-xs font-bold text-primary-700">
                  +{formatPriceWithUnit(PRICING_CONFIG.print.edit.price, PRICING_CONFIG.print.edit.unit)}
                </span>
              </label>
            </div>

            {/* Step 4: Finishing Jilid */}
            <div>
              <label className="block text-xs font-semibold text-gray-900 uppercase tracking-wider mb-2">
                4. Finishing Penjilidan
              </label>
              <select
                value={state.bindingType}
                onChange={(e) => setState((prev) => ({ ...prev, bindingType: e.target.value as BindingOption }))}
                className="w-full p-3.5 rounded-xl border border-gray-200 bg-white text-sm font-medium text-gray-800 focus:outline-none focus:border-primary-500"
              >
                <option value="none">Tanpa Jilid (Lembaran Lepas)</option>
                <option value="jilid_warna">
                  {PRICING_CONFIG.print.jilidWarna.name} (+{formatPriceWithUnit(PRICING_CONFIG.print.jilidWarna.price, PRICING_CONFIG.print.jilidWarna.unit)})
                </option>
                <option value="spiral">Jilid Spiral Kawat / Plastik (Konsultasi WA)</option>
                <option value="hardcover">Jilid Hard Cover Skripsi / Tesis (Konsultasi WA)</option>
              </select>
            </div>
          </>
        )}

        {/* SUB-FORM: CETAK FOTO DIGITAL (Minimal 5 Lembar) */}
        {state.serviceType === 'photo' && (
          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="block text-xs font-semibold text-gray-900 uppercase tracking-wider">
                2. Pilih Ukuran Pas Foto / Cetak Foto
              </label>
              <span className="text-xs font-bold text-amber-800 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200">
                {PRICING_CONFIG.photo.minOrderNote}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {(Object.keys(PRICING_CONFIG.photo.items) as PhotoSizeKey[]).map((key) => {
                const item = PRICING_CONFIG.photo.items[key];
                const isSelected = state.photoSize === key;

                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setState((prev) => ({ ...prev, photoSize: key }))}
                    className={`p-3.5 rounded-2xl border text-left transition-all ${
                      isSelected
                        ? 'border-primary-600 bg-primary-50/70 text-primary-900 ring-2 ring-primary-500/20'
                        : 'border-gray-200 hover:border-gray-300 text-gray-700 bg-white'
                    }`}
                  >
                    <span className="text-sm font-semibold block">{item.name}</span>
                    <span className="text-xs text-gray-500 block mb-1">{item.size}</span>
                    <span className="text-xs font-bold text-emerald-700">
                      {formatPriceWithUnit(item.price, item.unit)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* SUB-FORM: JILID DOKUMEN SAJA */}
        {state.serviceType === 'binding' && (
          <div>
            <label className="block text-xs font-semibold text-gray-900 uppercase tracking-wider mb-3">
              2. Pilih Jenis Jilid
            </label>
            <div className="space-y-2.5">
              <button
                type="button"
                onClick={() => setState((prev) => ({ ...prev, bindingType: 'jilid_warna' }))}
                className={`w-full p-3.5 rounded-xl border text-left flex items-center justify-between transition-all ${
                  state.bindingType === 'jilid_warna'
                    ? 'border-primary-600 bg-primary-50/70 text-primary-900 font-semibold'
                    : 'border-gray-200 hover:border-gray-300 text-gray-700 bg-white font-medium'
                }`}
              >
                <div>
                  <span className="text-sm block">{PRICING_CONFIG.print.jilidWarna.name} (Mika + Bufalo)</span>
                  <span className="text-xs text-emerald-700 font-bold">
                    {formatPriceWithUnit(PRICING_CONFIG.print.jilidWarna.price, PRICING_CONFIG.print.jilidWarna.unit)}
                  </span>
                </div>
                {state.bindingType === 'jilid_warna' && <CheckCircle2 className="w-5 h-5 text-primary-600" />}
              </button>

              <button
                type="button"
                onClick={() => setState((prev) => ({ ...prev, bindingType: 'spiral' }))}
                className={`w-full p-3.5 rounded-xl border text-left flex items-center justify-between transition-all ${
                  state.bindingType === 'spiral'
                    ? 'border-primary-600 bg-primary-50/70 text-primary-900 font-semibold'
                    : 'border-gray-200 hover:border-gray-300 text-gray-700 bg-white font-medium'
                }`}
              >
                <div>
                  <span className="text-sm block">Jilid Spiral Kawat / Plastik</span>
                  <span className="text-xs text-gray-500">Tarif dikonfirmasi via WhatsApp</span>
                </div>
                {state.bindingType === 'spiral' && <CheckCircle2 className="w-5 h-5 text-primary-600" />}
              </button>

              <button
                type="button"
                onClick={() => setState((prev) => ({ ...prev, bindingType: 'hardcover' }))}
                className={`w-full p-3.5 rounded-xl border text-left flex items-center justify-between transition-all ${
                  state.bindingType === 'hardcover'
                    ? 'border-primary-600 bg-primary-50/70 text-primary-900 font-semibold'
                    : 'border-gray-200 hover:border-gray-300 text-gray-700 bg-white font-medium'
                }`}
              >
                <div>
                  <span className="text-sm block">Jilid Hard Cover Skripsi / Tesis</span>
                  <span className="text-xs text-gray-500">Tarif dikonfirmasi via WhatsApp</span>
                </div>
                {state.bindingType === 'hardcover' && <CheckCircle2 className="w-5 h-5 text-primary-600" />}
              </button>
            </div>
          </div>
        )}

        {/* SUB-FORM: FOTOKOPI */}
        {state.serviceType === 'photocopy' && (
          <div className="p-5 rounded-2xl bg-amber-50/80 border border-amber-200/80 text-sm text-amber-900 space-y-2">
            <div className="font-semibold flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-amber-700" />
              Layanan Fotokopi & Penggandaan
            </div>
            <p className="text-xs leading-relaxed text-amber-800">
              Tarif fotokopi dihitung berdasarkan volume dokumen dan pilihan 1 sisi atau bolak-balik (duplex). Masukkan jumlah lembar dan kirim pesanan ke WhatsApp untuk konfirmasi biaya langsung.
            </p>
          </div>
        )}

        {/* STEP VOLUME: Lembar & Rangkap/Set */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-xs font-semibold text-gray-900 uppercase tracking-wider">
                {state.serviceType === 'photo' ? 'Jumlah Lembar Foto' : 'Jumlah Lembar Dokumen'}
              </label>
              {state.serviceType === 'photo' && (
                <span className="text-[11px] font-bold text-amber-700">Min. 5 Lembar</span>
              )}
            </div>
            <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden bg-white">
              <button
                type="button"
                onClick={() =>
                  setState((prev) => ({
                    ...prev,
                    sheetCount: Math.max(prev.serviceType === 'photo' ? 5 : 1, prev.sheetCount - 1),
                  }))
                }
                className="px-3.5 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-base transition-colors"
                aria-label="Kurangi lembar"
              >
                -
              </button>
              <input
                type="number"
                min={state.serviceType === 'photo' ? 5 : 1}
                value={state.sheetCount}
                onChange={(e) => {
                  const val = parseInt(e.target.value) || 1;
                  setState((prev) => ({ ...prev, sheetCount: val }));
                }}
                className="w-full text-center py-2 text-sm font-bold text-gray-900 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setState((prev) => ({ ...prev, sheetCount: prev.sheetCount + 1 }))}
                className="px-3.5 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-base transition-colors"
                aria-label="Tambah lembar"
              >
                +
              </button>
            </div>
            {breakdown.isPhotoBelowMin && (
              <p className="text-[11px] text-amber-700 mt-1.5 font-medium flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                Minimal pemesanan cetak foto adalah 5 lembar (otomatis disesuaikan).
              </p>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-900 uppercase tracking-wider mb-2">
              Jumlah Rangkap (Set)
            </label>
            <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden bg-white">
              <button
                type="button"
                onClick={() => setState((prev) => ({ ...prev, setCount: Math.max(1, prev.setCount - 1) }))}
                className="px-3.5 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-base transition-colors"
                aria-label="Kurangi set"
              >
                -
              </button>
              <input
                type="number"
                min={1}
                value={state.setCount}
                onChange={(e) => {
                  const val = parseInt(e.target.value) || 1;
                  setState((prev) => ({ ...prev, setCount: Math.max(1, val) }));
                }}
                className="w-full text-center py-2 text-sm font-bold text-gray-900 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setState((prev) => ({ ...prev, setCount: prev.setCount + 1 }))}
                className="px-3.5 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-base transition-colors"
                aria-label="Tambah set"
              >
                +
              </button>
            </div>
          </div>
        </div>

        {/* Catatan Khusus */}
        <div>
          <label className="block text-xs font-semibold text-gray-900 uppercase tracking-wider mb-2">
            Catatan Tambahan (Opsional)
          </label>
          <textarea
            rows={2}
            value={state.notes}
            onChange={(e) => setState((prev) => ({ ...prev, notes: e.target.value }))}
            placeholder="Contoh: Latar pas foto warna merah, kertas tebal 80 gram, cover jilid warna biru tua..."
            className="w-full p-3.5 rounded-xl border border-gray-200 text-sm font-normal text-gray-800 focus:outline-none focus:border-primary-500"
          />
        </div>

        {/* Reset Button */}
        <div className="pt-2 flex justify-end">
          <button
            type="button"
            onClick={resetForm}
            className="text-xs text-gray-500 hover:text-gray-800 flex items-center gap-1.5 transition-colors font-medium"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Formulir
          </button>
        </div>
      </div>

      {/* Sticky Order Summary & WhatsApp Action */}
      <div className="lg:col-span-5">
        <OrderSummaryCard state={state} breakdown={breakdown} />
      </div>
    </div>
  );
}
