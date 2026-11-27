import React from 'react';
import { X } from 'lucide-react';

interface GuideModalProps {
  open: boolean;
  onClose: () => void;
}

export const GuideModal: React.FC<GuideModalProps> = ({ open, onClose }) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="guide-title"
    >
      <div className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-xl sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <p className="text-xs font-semibold text-emerald-700">
              Panduan Siswa & Guru · Kelas 3 SD
            </p>
            <h2 id="guide-title" className="font-display mt-1 text-2xl font-bold text-slate-900">
              Cara Bermain Misi Warung Emak
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup panduan"
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 space-y-5 text-sm leading-relaxed text-slate-700">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <h3 className="font-display text-base font-bold text-slate-900">
                1. Dengarkan & Hafal Pesan Emak
              </h3>
              <p className="mt-1.5 text-slate-600">
                Emak akan menyebutkan daftar belanjaan berisi jumlah bilangan bulat (seperti 4 butir
                telur) dan pecahan (seperti 1/2 kg gula atau 2/4 loyang kue).
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <h3 className="font-display text-base font-bold text-slate-900">
                2. Perjalanan ke Warung
              </h3>
              <p className="mt-1.5 text-slate-600">
                Pindah jalur (Atas / Tengah / Bawah) untuk menghindari anjing galak (membuat mundur)
                dan teman yang mengajak main (tertahan 3 detik). Jawab Gerbang Kuis untuk bonus poin!
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <h3 className="font-display text-base font-bold text-slate-900">
                3. Belanja di Rak Bu RT
              </h3>
              <p className="mt-1.5 text-slate-600">
                Klik potongan kue/cokelat/timbangan agar sesuai pecahan yang diminta Emak, dan atur
                tombol tambah/kurang untuk barang bilangan bulat.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <h3 className="font-display text-base font-bold text-slate-900">
                4. Hitung Pecahan & Kembalian
              </h3>
              <p className="mt-1.5 text-slate-600">
                Di meja kasir, selesaikan 1 soal pecahan dan 1 soal pengurangan bilangan bulat (uang
                kembalian) menggunakan alat bantu visual jika diperlukan.
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4">
            <h3 className="font-display text-base font-bold text-emerald-950">
              Materi Kelas 3 SD yang Dilatih
            </h3>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-emerald-900">
              <li>Mengenal dan menyajikan pecahan sederhana (1/2, 1/3, 1/4, 2/5, 3/4, 5/6) dari benda konkret.</li>
              <li>Membandingkan nilai dua pecahan dan menjumlah/mengurang pecahan berpenyebut sama.</li>
              <li>Menggunakan garis bilangan bulat, penjumlahan, serta pengurangan ribuan (uang belanja & kembalian).</li>
            </ul>
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-lg bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800"
          >
            Siap Bermain
          </button>
        </div>
      </div>
    </div>
  );
};
