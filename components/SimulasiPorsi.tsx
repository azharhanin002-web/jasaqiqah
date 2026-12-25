"use client";

import { useState } from "react";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { simulasiPorsi, type MenuAqiqah } from "@/lib/simulasi-porsi";

export default function SimulasiPorsi() {
  const [input, setInput] = useState("50");
  const [menu, setMenu] = useState<MenuAqiqah>("sate");
  const jumlah = Number(input);
  const valid = input.trim() !== "" && Number.isSafeInteger(jumlah) && jumlah >= 1;
  const terlaluBanyak = valid && jumlah > 100;
  const pilihan = valid && !terlaluBanyak ? simulasiPorsi(jumlah, menu) : [];
  const menuText = menu === "sate" ? "sate dan tengkleng" : "bistik dan tengkleng";
  const wa = (paket?: { jenis: string; p: string }) => "https://wa.me/62895324383400?text=" + encodeURIComponent(
    `Assalamu'alaikum, saya ingin konsultasi ${valid ? jumlah : "jumlah"} porsi olahan aqiqah (${menuText})${paket ? `. Saya melihat paket kambing ${paket.jenis.toLowerCase()} Rp${paket.p} juta` : ""}. Mohon konfirmasi jumlah kambing, pembagian porsi, isi dan biaya nasi box, tanggal acara serta ongkir.`
  );

  return (
    <section id="simulasi-porsi" aria-labelledby="judul-simulasi-porsi" className="scroll-mt-28 bg-gray-50 border-y border-gray-100 py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-6">
        <p className="mb-2 text-xs font-bold uppercase tracking-widest text-primary">Alat bantu memilih paket</p>
        <h2 id="judul-simulasi-porsi" className="text-2xl md:text-3xl font-black tracking-tight text-primary">Simulasikan jumlah porsi aqiqah</h2>
        <p className="mt-3 max-w-3xl text-gray-700 leading-relaxed">Masukkan perkiraan jumlah penerima, termasuk cadangan. Bandingkan paket kambing betina dan jantan dari daftar harga Farhan berdasarkan contoh pembagian menu.</p>
        <div className="mt-6 grid gap-4 rounded-2xl border border-gray-200 bg-white p-5 sm:grid-cols-2">
          <div>
            <label htmlFor="jumlah-porsi" className="block font-bold text-primary">Target porsi olahan</label>
            <input id="jumlah-porsi" type="number" min="1" step="1" inputMode="numeric" value={input} onChange={(e) => setInput(e.target.value)} aria-describedby="keterangan-simulasi" className="mt-2 w-full rounded-xl border border-gray-400 bg-white px-4 py-3 text-primary focus:outline-none focus:ring-2 focus:ring-primary" />
          </div>
          <div>
            <label htmlFor="menu-porsi" className="block font-bold text-primary">Pilihan menu</label>
            <select id="menu-porsi" value={menu} onChange={(e) => setMenu(e.target.value as MenuAqiqah)} className="mt-2 w-full rounded-xl border border-gray-400 bg-white px-4 py-3 text-primary focus:outline-none focus:ring-2 focus:ring-primary">
              <option value="sate">Sate + tengkleng</option>
              <option value="bistik">Bistik + tengkleng</option>
            </select>
          </div>
          <p id="keterangan-simulasi" className="text-sm leading-relaxed text-gray-600 sm:col-span-2">Contoh pembagian: 5 tusuk sate dan 1 porsi tengkleng, atau 1 porsi bistik dan 1 porsi tengkleng per penerima. Ini bukan jaminan isi nasi box.</p>
        </div>
        <div aria-live="polite" aria-atomic="true" className="mt-5">
          {!valid ? <p className="rounded-xl border border-gray-300 bg-white p-4 text-gray-700">Masukkan jumlah porsi berupa bilangan bulat minimal 1.</p> : terlaluBanyak ? (
            <div className="rounded-xl border border-gray-300 bg-white p-5 text-gray-700">
              <p>Target {jumlah} porsi melebihi contoh paket tunggal dalam daftar harga. Konsultasikan kebutuhan ini agar admin dapat menyusun penawaran yang sesuai.</p>
              <a href={wa()} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-3 font-bold text-white"><MessageCircle size={18} aria-hidden="true" /> Tanya kebutuhan porsi</a>
            </div>
          ) : (
            <>
              <p className="mb-3 text-sm font-semibold text-gray-700">Contoh paket dengan jumlah olahan yang mencukupi untuk {jumlah} penerima:</p>
              <div className="grid gap-4 sm:grid-cols-2">
                {pilihan.map((paket) => (
                  <div key={paket.jenis} className="flex flex-col rounded-2xl border border-gray-200 bg-white p-5">
                    <h3 className="font-bold text-primary">Kambing {paket.jenis}</h3>
                    <p className="mt-1 text-2xl font-black text-primary">Rp{paket.p} juta</p>
                    <p className="mt-3 text-gray-700">{menu === "sate" ? `${paket.sate} tusuk sate` : `${paket.bistik} porsi bistik`} + {paket.tengkleng} porsi tengkleng</p>
                    <a href={wa(paket)} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-center font-bold text-white"><MessageCircle size={18} aria-hidden="true" /> Tanya paket {paket.jenis.toLowerCase()}</a>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
        <p className="mt-5 text-sm leading-relaxed text-gray-600">Harga di atas adalah harga paket kambing dan olahan pada daftar Farhan, bukan total harga nasi box, ongkir, atau rekomendasi jumlah hewan untuk ibadah. Konfirmasikan semuanya dengan admin. <Link href="/#paket" className="font-bold text-primary underline">Lihat seluruh daftar harga</Link> atau <Link href="/#nasi-box" className="font-bold text-primary underline">lihat pilihan nasi box</Link>.</p>
      </div>
    </section>
  );
}
