import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import SimulasiPorsi from "@/components/SimulasiPorsi";
import { hargaJantan, hargaBetina } from "@/lib/harga-aqiqah";
import { CheckCircle2, MessageCircle, TrendingUp, Users, ChefHat } from "lucide-react";

// --- SEO & METADATA (Spesifik untuk Halaman Aqiqah Purwokerto) ---
export const metadata: Metadata = {
  metadataBase: new URL("https://jasaqiqah.my.id"),
  title: "Paket Aqiqah Purwokerto – Harga, Menu & Pengantaran",
  description: "Cek paket aqiqah Purwokerto mulai Rp1,7 juta, pilihan sate, bistik dan tengkleng, nasi box serta pengantaran. Lokasi Farhan Aqiqah di Karangklesem.",
  keywords: ["aqiqah purwokerto", "jasa aqiqah banyumas", "paket aqiqah purwokerto", "aqiqah terdekat", "farhan aqiqah purwokerto"],
  alternates: { canonical: "/aqiqah-purwokerto" },
  openGraph: {
    title: "Farhan Aqiqah - Jasa Aqiqah Purwokerto & Banyumas Terbaik",
    description: "Profesional, Praktis, dan Sesuai Syariat. Layanan aqiqah terpercaya dengan bonus lengkap di Purwokerto.",
    url: "https://jasaqiqah.my.id/aqiqah-purwokerto",
    siteName: "Farhan Aqiqah",
    images: [{ url: "/images/og-image-large.png", width: 1200, height: 630, alt: "Farhan Aqiqah Purwokerto" }],
    locale: "id_ID",
    type: "article",
  },
};

// --- DATA UNTUK ARTIKEL ---
const benefits = [
  { icon: CheckCircle2, text: "Kambing Jantan/Betina Cukup Umur & Sehat" },
  { icon: ChefHat, text: "Masakan Lezat & Higienis (Sate, Tengkleng, Bistik)" },
  { icon: Users, text: "Layanan Profesional & Pengiriman Tepat Waktu" },
  { icon: TrendingUp, text: "Bonus Lengkap: Sertifikat, Dokumentasi, Souvenir" },
];

// Pilihan awal mengikuti sumber data harga yang sama dengan halaman beranda.
const paketAwal = [
  { nama: "Kambing Betina", ...hargaBetina[0] },
  { nama: "Kambing Jantan", ...hargaJantan[0] },
];
const konsultasi = "https://wa.me/62895324383400?text=" + encodeURIComponent(
  "Assalamu'alaikum, saya ingin konsultasi paket aqiqah Purwokerto. Tanggal acara: ...; kecamatan: ...; jumlah nasi box: ...; pilihan menu: ..."
);

export default function AqiqahPurwokertoPage() {
  return (
    <>
      <div className="w-full bg-white overflow-hidden">
        
        {/* 1. HERO SECTION (SIMPLE & OPTIMIZED) */}
        <section className="pt-28 pb-10 bg-gray-50 border-b border-gray-100">
          <div className="max-w-6xl mx-auto px-6 text-center">
            <p className="text-accent font-black text-xs md:text-sm uppercase tracking-[0.3em] mb-4">Solusi Ibadah Buah Hati</p>
            <h1 className="text-4xl md:text-6xl font-black text-primary mb-4 tracking-tighter leading-tight">
              Paket Aqiqah <br className="hidden md:block" /> Purwokerto
            </h1>
            <p className="max-w-3xl mx-auto text-gray-500 font-medium leading-relaxed mb-6">
              Farhan Aqiqah melayani empat kecamatan Purwokerto dari workshop di Karangklesem. Paket kambing mulai <strong className="text-primary">Rp{hargaBetina[0].p} juta</strong>, dengan pilihan sate atau bistik dan tengkleng, serta tambahan nasi box sesuai kebutuhan acara.
            </p>
            <Link href={konsultasi} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-4 bg-primary text-white px-10 py-5 rounded-2xl font-black uppercase text-xs tracking-widest shadow-2xl hover:scale-105 transition-all">
              <MessageCircle size={18} /> Konsultasi Gratis Sekarang
            </Link>
            <div className="mt-5 flex flex-wrap justify-center gap-4">
              <Link href="#harga-paket" className="font-bold text-primary underline">Bandingkan harga dan pilihan porsi</Link>
              <Link href="#simulasi-porsi" className="font-bold text-primary underline">Simulasi porsi aqiqah</Link>
              <Link href="/kontak" className="font-bold text-primary underline">Lokasi workshop &amp; kontak</Link>
            </div>
          </div>
        </section>

        <section id="harga-paket" aria-labelledby="judul-harga-paket" className="scroll-mt-24 bg-white py-10 md:py-14">
          <div className="mx-auto max-w-6xl px-6">
            <h2 id="judul-harga-paket" className="text-2xl md:text-3xl font-black text-primary tracking-tight">Harga paket aqiqah Purwokerto</h2>
            <p className="mt-2 mb-6 text-gray-600">Dua contoh paket awal dari daftar harga Farhan Aqiqah. Pilih salah satu kombinasi menu di setiap paket.</p>
            <div className="grid gap-5 lg:grid-cols-[2fr_1fr] items-start">
              <div className="grid gap-4 sm:grid-cols-2">
                {paketAwal.map((paket) => (
                  <div key={paket.nama} className="rounded-2xl border border-gray-200 bg-gray-50 p-5">
                    <h3 className="font-bold text-lg text-primary">{paket.nama}</h3>
                    <p className="mt-1 font-black text-2xl text-primary">Rp{paket.p} juta</p>
                    <div className="mt-4 space-y-2 text-sm text-gray-700">
                      <p><strong>{paket.sate} tusuk sate</strong> + {paket.tengkleng} porsi tengkleng</p>
                      <p className="text-xs font-bold uppercase tracking-wider text-accent">atau</p>
                      <p><strong>{paket.bistik} porsi bistik</strong> + {paket.tengkleng} porsi tengkleng</p>
                    </div>
                  </div>
                ))}
              </div>
              <figure className="overflow-hidden rounded-2xl border border-gray-200 bg-gray-50">
                <Image
                  src="https://cdn.sanity.io/images/nr91ekf5/production/bc59576c3e2fb9c715c92fe7a72205d1a2536eac-1280x720.png?w=640&auto=format"
                  width={640}
                  height={360}
                  sizes="(max-width: 1023px) calc(100vw - 48px), 360px"
                  alt="Dus Farhan Aqiqah, nasi box, dan wadah hidangan yang sedang dikemas"
                  className="h-auto w-full"
                />
                <figcaption className="px-4 py-3 text-xs text-gray-600">Dokumentasi pengemasan Farhan Aqiqah.</figcaption>
              </figure>
            </div>
            <p className="mt-5 text-sm text-gray-700">Perlu nasi box? Konfirmasikan isi, jumlah, biaya tambahan, ketersediaan menu dan pengantaran kepada admin sebelum memesan.</p>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
              <Link href="/#paket" className="font-bold text-primary underline">Lihat semua harga paket</Link>
              <Link href="/panduan-paket-aqiqah" className="font-bold text-primary underline">Panduan menghitung porsi</Link>
              <Link href={konsultasi} target="_blank" rel="noopener noreferrer" className="font-bold text-primary underline">Tanyakan estimasi pesanan lewat WhatsApp</Link>
            </div>
          </div>
        </section>

        <SimulasiPorsi />

        {/* 2. ARTIKEL UTAMA (SEMANTIC HTML) */}
        <article className="py-24">
          <div className="max-w-4xl mx-auto px-6 prose prose-accent prose-sm md:prose-base prose-headings:font-black prose-headings:tracking-tight prose-headings:text-primary prose-p:font-medium prose-p:leading-relaxed prose-p:text-gray-600 prose-a:text-accent prose-a:no-underline hover:prose-a:underline">
            
            <h2 id="mengapa">Mengapa Harus Selektif Memilih Jasa Aqiqah di Purwokerto?</h2>
            <p>
              Purwokerto, sebagai pusat Kabupaten Banyumas, memiliki banyak pilihan layanan aqiqah. Namun, aqiqah bukan sekadar memesan makanan. Ini adalah ibadah yang memiliki ketetapan hukum fiqih. Salah dalam pemilihan hewan, proses penyembelihan, atau pengolahan masakan dapat berisiko pada keabsahan ibadah tersebut.
            </p>
            <p>
              Oleh karena itu, memilih Jasa Aqiqah Purwokerto yang <strong>profesional</strong> dan <strong>sesuai syariat</strong> adalah prioritas utama. Anda berhak mendapatkan ketenangan pikiran bahwa ibadah Anda dikelola oleh tim yang ahli dan amanah.
            </p>

            <blockquote className="bg-[#fcf8e8] p-8 rounded-3xl border border-accent/20 my-12">
              <h3 className="text-primary !text-2xl mt-0">Farhan Aqiqah Purwokerto: Pilihan Menu dan Layanan</h3>
              <p className="text-gray-700 !leading-relaxed">Farhan Aqiqah hadir di Purwokerto dengan komitmen tunggal: menyempurnakan ibadah aqiqah Anda dengan layanan yang tak tertandingi. Kami memadukan ketaatan pada syariat dengan pengalaman mengolah hidangan kambing.</p>
            </blockquote>

            <h2 id="kriteria">Kriteria Jasa Aqiqah Purwokerto Terpercaya</h2>
            <p>Berikut adalah 4 kriteria utama yang wajib Anda perhatikan saat memilih layanan aqiqah di Purwokerto, Banyumas, dan sekitarnya:</p>

            <h3 id="syariat">1. Kesesuaian Syariat Islam</h3>
            <p>
              Ini adalah kriteria mutlak. Tim kami di Farhan Aqiqah memastikan bahwa hewan aqiqah (baik kambing jantan maupun betina) memenuhi kriteria umur, kesehatan, dan fisik. Proses penyembelihan dilakukan oleh penjagal yang bersertifikat dan memahami kaidah fikih penyembelihan secara mendalam.
            </p>

            <h3 id="kualitas">2. Kualitas dan Rasa Masakan</h3>
            <p>
              Masakan yang lezat adalah bentuk penghormatan terbaik untuk tamu undangan dan kerabat. Tim koki kami ahli dalam mengolah daging kambing menjadi hidangan tanpa bau prengus, empuk, dan kaya bumbu. Pilihan menu favorit kami meliputi Sate, Tengkleng, dan Bistik yang autentik.
            </p>

            <p>Kenali pengalaman tim pengolah hidangan kami melalui <Link href="/blog/dari-sate-kmc-ke-farhan-aqiqah-kualitas-rasa-dari-tim-yang-sama">kisah dapur Sate KMC dan Farhan Aqiqah</Link>.</p>

            <h3 id="praktis">3. Pelayanan Praktis & Lengkap</h3>
            <p>
              Keluarga modern membutuhkan layanan yang serba praktis. Farhan Aqiqah menawarkan paket lengkap "Siap Antar". Kami tidak hanya menyiapkan masakan, tetapi juga paket Nasi Box premium yang higienis, lengkap dengan buah semangka atau pisang sebagai pencuci mulut.
            </p>

            <h3 id="bonus">4. Bonus Eksklusif</h3>
            <p>
              Kami menawarkan dokumentasi dan pilihan paket untuk memudahkan keluarga merencanakan acara. Paket Anda sudah termasuk:
            </p>
            <div className="grid md:grid-cols-2 gap-4 my-8 not-prose">
              {benefits.map((benefit, i) => (
                <div key={i} className="flex items-center gap-3 bg-white p-5 rounded-xl border border-gray-100 shadow-sm transition-all hover:border-accent/30">
                  <benefit.icon className="w-5 h-5 flex-shrink-0 text-accent" strokeWidth={2.5} />
                  <span className="text-primary font-bold text-xs md:text-sm">{benefit.text}</span>
                </div>
              ))}
            </div>

            <h2 id="area">Area Layanan Farhan Aqiqah Purwokerto</h2>
            <p>
              Kami dengan bangga melayani seluruh area di Purwokerto Selatan, Purwokerto Barat, Purwokerto Timur, dan Purwokerto Utara. Selain itu, kami juga menjangkau seluruh area di Kabupaten Banyumas dan sekitarnya, termasuk Cilacap, Purbalingga, dan Banjarnegara. Tim armada kami berkomitmen untuk pengiriman yang tepat waktu.
            </p>

            <h2>Persiapan pengantaran aqiqah</h2>
            <p>Setelah memilih paket, gunakan <Link href="/blog/checklist-pengiriman-nasi-box-aqiqah-purwokerto">checklist pengiriman nasi box aqiqah di Purwokerto</Link> untuk menyiapkan jadwal, alamat dan jumlah hidangan.</p>
            <p>Di luar kota? Kami juga melayani <Link href="/aqiqah-banyumas">Kabupaten Banyumas</Link> dan <Link href="/aqiqah-purbalingga">Purbalingga</Link>.</p>

            <h2 id="kesimpulan">Kesimpulan: Pesan di Jasa Aqiqah Purwokerto Terbaik</h2>
            <p>
              Menyempurnakan ibadah buah hati adalah bentuk syukur terbaik. Pilihlah Jasa Aqiqah Purwokerto yang memberikan jaminan kesesuaian syariat, kelezatan masakan, dan pelayanan profesional.
            </p>
            <p>
              Jangan ragu untuk mengonsultasikan kebutuhan aqiqah buah hati Anda dengan tim ahli kami di Farhan Aqiqah. Kami siap membantu Anda menyusun paket terbaik dengan harga yang transparan dan kompetitif.
            </p>
          </div>
        </article>

        <section className="bg-gray-50 border-y border-gray-100 py-12 md:py-16" aria-labelledby="pertanyaan-paket">
          <div className="max-w-4xl mx-auto px-6">
            <h2 id="pertanyaan-paket" className="text-2xl md:text-3xl font-black text-primary mb-6">Pertanyaan sebelum memesan aqiqah</h2>
            <div className="space-y-3">
              {[
                { q: "Apakah harga paket di atas sudah termasuk nasi box?", a: "Contoh harga menunjukkan paket kambing dan jumlah sate atau bistik dengan tengkleng. Tanyakan isi, jumlah dan biaya nasi box yang Anda butuhkan kepada admin sebelum memesan." },
                { q: "Bagaimana memastikan jumlah hidangan sesuai jumlah tamu?", a: "Hitung penerima dan cadangan terlebih dahulu. Sate dihitung per tusuk, sedangkan bistik dan tengkleng dihitung per porsi. Gunakan panduan menghitung porsi, lalu konfirmasikan pengemasan dengan admin." },
                { q: "Kapan bisa konsultasi langsung di workshop?", a: "Workshop di Jl. Lesanpura No. 17, Karangklesem, buka setiap hari pukul 08.00–20.00 WIB. WhatsApp tetap tersedia 24 jam." },
                { q: "Bagaimana mengetahui biaya pengiriman?", a: "Sebutkan kecamatan, waktu dan jumlah titik antar saat berkonsultasi. Admin akan mengonfirmasi jadwal serta biaya pengiriman yang berlaku sebelum pesanan disepakati." },
              ].map((faq) => (
                <details key={faq.q} className="rounded-xl bg-white border border-gray-200 p-5">
                  <summary className="font-bold text-primary cursor-pointer">{faq.q}</summary>
                  <p className="mt-3 text-gray-700 leading-relaxed">{faq.a}</p>
                </details>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
              <Link href="/panduan-paket-aqiqah" className="font-bold text-primary underline">Panduan menghitung porsi</Link>
              <Link href="/kontak" className="font-bold text-primary underline">Lokasi dan jam workshop</Link>
              <a href={konsultasi} target="_blank" rel="noopener noreferrer" className="font-bold text-primary underline">Minta estimasi paket</a>
            </div>
          </div>
        </section>

        {/* 3. FINAL CTA SECTION (STYLING MODERN GOLD) */}
        <section className="py-24 bg-gradient-to-b from-[#0f0e0a] via-[#261a02] to-[#0f0e0a] text-center relative overflow-hidden">
          <div className="max-w-4xl mx-auto px-6 relative z-10 space-y-8">
            <p className="text-accent font-black text-[10px] md:text-xs uppercase tracking-[0.5em]">Layanan Spesialis Aqiqah Purwokerto</p>
            <h2 className="text-4xl md:text-5xl font-black text-white tracking-tighter uppercase leading-tight">
              Konsultasi Gratis Via WhatsApp Sekarang
            </h2>
            <p className="max-w-xl mx-auto text-white/50 font-medium leading-relaxed">
              Punya pertanyaan mengenai pemilihan kambing jantan, harga betina, atau area pengiriman di luar Purwokerto? Tim kami siap menjawabnya melalui WhatsApp dalam hitungan menit.
            </p>
            <div className="flex flex-col items-center gap-6 pt-6">
              <Link href={konsultasi} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-4 bg-accent text-[#0f0e0a] px-12 py-6 rounded-2xl font-black uppercase text-xs tracking-widest shadow-2xl hover:scale-105 transition-all">
                <MessageCircle size={20} /> CHAT ADMIN FARHAN AQIQAH
              </Link>
              <p className="text-accent text-[10px] uppercase font-bold tracking-widest">Sesuai Brosur: Sate, Tengkleng, Bistik</p>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}