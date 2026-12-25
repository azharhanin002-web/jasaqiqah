import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

const url = "https://jasaqiqah.my.id/panduan-paket-aqiqah";
const title = "Panduan Memilih Paket Aqiqah dan Menghitung Porsi";
const description = "Cara memilih jumlah porsi, menu sate atau bistik, tengkleng, dan tambahan nasi box. Simak contoh perhitungan sebelum pesan aqiqah di Purwokerto.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    title,
    description,
    url,
    type: "article",
    siteName: "Farhan Aqiqah",
    locale: "id_ID",
    images: [{ url: "/images/gallery-sate.jpg", alt: "Sate kambing dalam dokumentasi hidangan Farhan Aqiqah" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/images/gallery-sate.jpg"] },
};

const konsultasi = "https://wa.me/62895324383400?text=" + encodeURIComponent(
  "Assalamu'alaikum, saya ingin konsultasi paket aqiqah. Tanggal acara: ...; Kecamatan: ...; Perkiraan jumlah nasi box: ...; Pilihan menu (sate/bistik/belum tahu): ...; Mohon rincian paket, tambahan nasi box dan ongkir."
);

const examples = [
  { box: 50, sate: 250, tengkleng: 50 },
  { box: 60, sate: 300, tengkleng: 60 },
  { box: 80, sate: 400, tengkleng: 80 },
];

export default function PanduanPaketAqiqah() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    mainEntityOfPage: url,
    image: "https://jasaqiqah.my.id/images/gallery-sate.jpg",
    author: { "@type": "Organization", name: "Farhan Aqiqah", url: "https://jasaqiqah.my.id" },
    publisher: { "@type": "Organization", name: "Farhan Aqiqah", logo: { "@type": "ImageObject", url: "https://jasaqiqah.my.id/images/logo-farhan.png" } },
    inLanguage: "id-ID",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <div className="bg-primary px-6 pb-12 pt-36 text-white">
        <div className="mx-auto max-w-4xl">
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-white/80">
            <Link href="/" className="underline">Beranda</Link> / <Link href="/blog" className="underline">Artikel</Link> / Panduan memilih paket
          </nav>
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-accent">Panduan pelanggan Farhan Aqiqah</p>
          <h1 className="text-4xl font-black leading-tight text-white md:text-5xl">{title}</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/80">{description}</p>
        </div>
      </div>

      <article className="mx-auto max-w-4xl px-6 pb-20 pt-10">
        <figure className="mb-10">
          <Image src="/images/gallery-sate.jpg" width={960} height={720} sizes="(max-width: 896px) 100vw, 896px" priority alt="Hidangan sate kambing dan kuah dalam dokumentasi Farhan Aqiqah" className="h-auto w-full rounded-2xl object-cover" />
          <figcaption className="mt-3 text-sm text-gray-500">Dokumentasi hidangan Farhan Aqiqah. Pilihan paket dan jumlah menu dapat disesuaikan dengan kebutuhan acara.</figcaption>
        </figure>
        <div className="prose prose-lg max-w-none prose-headings:text-primary prose-a:text-primary prose-a:font-semibold">
          <p>Menyiapkan paket aqiqah bukan hanya memilih jenis kambing. Ayah dan Bunda juga perlu menentukan berapa keluarga yang akan menerima makanan, apakah ada hidangan untuk tamu di rumah, dan bagaimana makanan akan dibagikan. Dengan menghitung kebutuhan sejak awal, Anda dapat berkonsultasi dengan penyedia jasa menggunakan angka yang jelas.</p>
          <h2>1. Tentukan jumlah penerima dan cadangan</h2>
          <p>Tulis daftar keluarga, tetangga, kerabat, serta penerima sedekah. Pisahkan nasi box yang akan diantar dari makanan untuk tamu di rumah agar tidak dihitung dua kali. Misalnya, untuk 48 penerima dan 2 box cadangan, kebutuhan awalnya 50 box. Sesuaikan cadangan bila jumlah penerima belum pasti.</p>
          <h2>2. Hitung menu sesuai jumlah box</h2>
          <p>Farhan Aqiqah memiliki paket dengan pilihan sate dan tengkleng atau bistik dan tengkleng. Berikut contoh pembagian matematis menggunakan jumlah hidangan yang tercantum pada daftar paket Farhan. Ini bukan daftar harga baru atau jaminan isi nasi box; konfirmasikan pembagian dan pengemasan saat memesan.</p>
          <div className="overflow-x-auto" role="region" aria-label="Contoh pembagian porsi olahan" tabIndex={0}>
            <table className="min-w-[360px]">
              <thead><tr><th scope="col">Target box</th><th scope="col">Tusuk sate</th><th scope="col">Porsi tengkleng</th><th scope="col">Ilustrasi pembagian</th></tr></thead>
              <tbody>{examples.map((item) => (
                <tr key={item.box}><td>{item.box}</td><td>{item.sate}</td><td>{item.tengkleng}</td><td>5 tusuk + 1 porsi</td></tr>
              ))}</tbody>
            </table>
          </div>
          <p>Ingin menghitung jumlah penerima yang berbeda? Coba <Link href="/aqiqah-purwokerto#simulasi-porsi">simulasi porsi aqiqah Farhan</Link> untuk membandingkan paket kambing dan olahan berdasarkan target Anda. Harga hasil simulasi belum menjadi total nasi box atau ongkir.</p>
          <p>Jika memilih bistik, hitung jumlah porsinya, bukan tusuk sate. Cek menu dan jumlah yang tersedia pada <Link href="/#paket">daftar harga paket aqiqah Farhan</Link>, lalu tanyakan apakah nasi box termasuk atau dihitung sebagai tambahan. Untuk memilih kambing dan ketentuan ibadah, konsultasikan kebutuhan keluarga sesuai tuntunan syariat.</p>
          <h2>3. Bedakan harga paket kambing dari nasi box</h2>
          <p>Harga kambing dan olahan, jumlah porsi, serta tambahan nasi box perlu dikonfirmasi bersama. Saat meminta penawaran, sebutkan jumlah box, menu, area dan tanggal pengiriman, serta apakah memerlukan sertifikat, dokumentasi, atau souvenir. Dengan begitu, perbandingan harga antarpaket lebih mudah dan tidak hanya didasarkan pada angka termurah.</p>
          <h2>4. Pastikan jadwal dan area pengiriman</h2>
          <p>Untuk keluarga di <Link href="/aqiqah-purwokerto">Purwokerto</Link>, <Link href="/aqiqah-banyumas">Banyumas</Link>, dan <Link href="/aqiqah-purbalingga">Purbalingga</Link>, informasikan titik antar, jumlah lokasi pembagian, dan jam makanan dibutuhkan. Tim Farhan dapat membantu mengecek pilihan paket serta ketersediaan jadwal.</p>
          <h2>Checklist sebelum menghubungi admin</h2>
          <ul>
            <li>Tanggal acara dan waktu paket perlu tiba.</li>
            <li>Jumlah keluarga, tamu, serta box cadangan.</li>
            <li>Pilihan kambing dan menu sate atau bistik dengan tengkleng.</li>
            <li>Kebutuhan nasi box, kartu ucapan, sertifikat dan dokumentasi.</li>
            <li>Alamat pengantaran dan anggaran keseluruhan.</li>
          </ul>
          <p>Belum yakin memilih paket? Mulailah dari <Link href="/#paket">daftar harga lengkap</Link> atau konsultasi melalui WhatsApp dengan jumlah penerima yang sudah Anda hitung. Anda juga dapat melihat <Link href="/kontak">lokasi workshop Farhan Aqiqah</Link> di Karangklesem, Purwokerto Selatan.</p>
        </div>
        <aside className="mt-10 rounded-2xl bg-gray-50 p-6 text-center">
          <h2 className="text-xl font-black text-primary">Konsultasikan jumlah porsi kebutuhan acara Anda</h2>
          <a href={konsultasi} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block rounded-xl bg-primary px-6 py-3 font-bold text-white">Tanya Paket Lewat WhatsApp</a>
        </aside>
      </article>
    </>
  );
}
