import { MetadataRoute } from 'next';
import { client } from "@/sanity/lib/client";
import { groq } from "next-sanity";

// Di-generate ulang tiap 1 jam (cukup, dan tidak membebani Sanity di setiap crawl)
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://www.jasaqiqah.my.id';

  // Ambil data Sanity
  const posts = await client.fetch(groq`*[_type == "post" && defined(slug.current)] { "slug": slug.current, _updatedAt }`);

  const blogEntries = posts.map((post: any) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post._updatedAt),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  return [
    // lastModified sengaja tidak diisi untuk halaman statis: new Date() membuat semua halaman
    // tampak "baru diubah" tiap saat, sehingga Google belajar mengabaikan sinyal ini.
    { url: baseUrl, priority: 1 },
    { url: `${baseUrl}/blog`, priority: 0.8 },
    { url: `${baseUrl}/kontak`, priority: 0.5 },
    { url: `${baseUrl}/jasa-aqiqah`, priority: 0.7 },
    { url: `${baseUrl}/panduan-paket-aqiqah`, priority: 0.8 },
    // PASTIKAN tiga halaman landing ini benar-benar ada (tidak 404). Hapus yang belum ada.
    { url: `${baseUrl}/aqiqah-purwokerto`, priority: 0.9 },
    { url: `${baseUrl}/aqiqah-banyumas`, priority: 0.9 },
    { url: `${baseUrl}/aqiqah-purbalingga`, priority: 0.9 },
    ...blogEntries,
  ];
}