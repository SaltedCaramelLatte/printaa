import { Metadata } from 'next';
import { Calculator, Check } from 'lucide-react';
import { CalculatorSection } from '@/features/calculator/components/CalculatorSection';

export const metadata: Metadata = {
  title: 'Kalkulator Estimasi Biaya Cetak & Pemesanan WhatsApp',
  description:
    'Hitung otomatis estimasi biaya cetak dokumen, pas foto, dan penjilidan sesuai tarif resmi Print AA Makassar. Lengkap dengan generator pesanan langsung ke WhatsApp.',
};

export default function KalkulatorPage(): JSX.Element {
  return (
    <div className="min-h-screen bg-gray-50 pt-12 pb-24">
      {/* Header Section */}
      <section className="bg-white border-b border-gray-200 py-12 lg:py-16">
        <div className="container-custom max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold uppercase tracking-wider mb-4">
            <Calculator className="w-3.5 h-3.5 text-emerald-600" />
            Kalkulator Estimasi Biaya Resmi Print AA
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight leading-tight mb-4">
            Kalkulator Estimasi Biaya Cetak
          </h1>
          <p className="text-base sm:text-lg text-gray-600 leading-relaxed font-normal">
            Simulasikan kebutuhan cetak berkas dokumen, pas foto, dan penjilidan Anda secara otomatis. Perhitungan menggunakan
            daftar tarif resmi Print AA dan langsung tersusun ke draf pesan WhatsApp resmi toko.
          </p>

          {/* Pricing Policy Notice */}
          <div className="mt-8 p-5 rounded-2xl bg-emerald-50/80 border border-emerald-200/90 flex items-start gap-3.5 shadow-sm">
            <div className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
              <Check className="w-4 h-4" strokeWidth={3} />
            </div>
            <div className="text-sm text-emerald-950 leading-relaxed font-normal">
              <strong className="font-semibold">Tarif Terpusat & Akurat:</strong> Seluruh perhitungan pada kalkulator ini terhubung langsung ke konfigurasi harga resmi. Anda dapat langsung melihat rincian biaya tanpa kalkulasi manual dan mengirimkannya ke WhatsApp resmi toko.
            </div>
          </div>
        </div>
      </section>

      {/* Main Interactive Form & Summary */}
      <section className="py-12">
        <div className="container-custom max-w-4xl">
          <CalculatorSection />
        </div>
      </section>
    </div>
  );
}
