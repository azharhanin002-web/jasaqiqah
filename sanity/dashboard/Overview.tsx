'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import type { ComponentType } from 'react';
import { useClient, useWorkspace } from 'sanity';
import { IntentLink, Link } from 'sanity/router';
import {
  AddDocumentIcon, ChevronRightIcon, ClockIcon, CommentIcon, DocumentTextIcon,
  EditIcon, ImageIcon, InfoOutlineIcon, LaunchIcon, RefreshIcon, TagsIcon,
  UsersIcon, ImagesIcon,
} from '@sanity/icons';
import { Badge, Box, Button, Card, Flex, Grid, Heading, Spinner, Stack, Text } from '@sanity/ui';
import styled from 'styled-components';

type Article = { _id: string; title?: string; _updatedAt: string };
type OverviewData = {
  published: number;
  drafts: number;
  gallery: number;
  testimonies: number;
  recent: Article[];
  recentDrafts: Article[];
};

const query = `{
  "published": count(*[_type == "post" && !(_id in path("drafts.**")) && !(_id in path("versions.**"))]),
  "drafts": count(*[_type == "post" && _id in path("drafts.**")]),
  "gallery": count(*[_type == "gallery" && !(_id in path("drafts.**")) && !(_id in path("versions.**"))]),
  "testimonies": count(*[_type == "testimony" && !(_id in path("drafts.**")) && !(_id in path("versions.**"))]),
  "recent": *[_type == "post" && !(_id in path("drafts.**")) && !(_id in path("versions.**"))] | order(_updatedAt desc)[0...5]{_id, title, _updatedAt},
  "recentDrafts": *[_type == "post" && _id in path("drafts.**")] | order(_updatedAt desc)[0...5]{_id, title, _updatedAt}
}`;

const Scroll = styled(Box)`
  height: 100%; overflow-y: auto; overscroll-behavior-y: contain;
`;
const Layout = styled(Stack)`
  max-width: 1190px; margin: 0 auto;
`;
const Hero = styled.div`
  position: relative; overflow: hidden; border-radius: 20px;
  background: radial-gradient(circle at 98% 0%, #51401b 0%, transparent 45%),
    linear-gradient(135deg, #181b19 0%, #242b25 100%);
  color: #fff; padding: clamp(24px, 4vw, 48px);
  isolation: isolate;
  &::after {
    content: ''; position: absolute; z-index: -1; inset: -140px -90px auto auto;
    width: 400px; height: 400px; border: 1px solid #d3ad5b44; border-radius: 50%;
    box-shadow: 0 0 0 45px #d3ad5b0c, 0 0 0 90px #d3ad5b08, 0 0 0 135px #d3ad5b05;
  }
`;
const Kicker = styled.div`
  color: #ead18e; text-transform: uppercase; letter-spacing: .16em;
  font-weight: 700; font-size: 11px; display: flex; gap: 9px; align-items: center;
  &::before { content: ''; width: 25px; height: 1px; background: #ead18e; }
`;
const HeroTitle = styled.h1`
  font-size: clamp(29px, 4vw, 44px); font-weight: 700; letter-spacing: -.035em;
  line-height: 1.1; margin: 0; max-width: 600px;
`;
const HeroDescription = styled.p`
  color: #dbded9; max-width: 560px; line-height: 1.6; font-size: 15px; margin: 0;
`;
const PrimaryLink = styled(IntentLink)`
  display: inline-flex; align-items: center; gap: 8px; padding: 12px 16px;
  background: #ead18e; color: #241e0c; border-radius: 8px; font-size: 13px; font-weight: 700;
  text-decoration: none; transition: background .15s;
  &:hover { background: #f5e3b1; }
  &:focus-visible { outline: 2px solid #fff; outline-offset: 3px; }
`;
const SecondaryLink = styled.a`
  display: inline-flex; align-items: center; gap: 8px; padding: 11px 15px;
  color: #fff; border: 1px solid #ffffff50; border-radius: 8px; font-size: 13px;
  font-weight: 600; text-decoration: none; transition: background .15s;
  &:hover { background: #ffffff16; }
  &:focus-visible { outline: 2px solid #fff; outline-offset: 3px; }
`;
const ShortcutLink = styled(Link)`
  color: inherit; text-decoration: none; display: block; min-width: 0; border-radius: 10px;
  &:focus-visible { outline: 2px solid currentColor; outline-offset: 3px; }
  &:hover > div { box-shadow: inset 0 0 0 2px currentColor; }
`;
const RowLink = styled(IntentLink)`
  display: block; color: inherit; text-decoration: none; border-radius: 6px;
  &:focus-visible { outline: 2px solid currentColor; outline-offset: 2px; }
  &:hover { background: color-mix(in srgb, currentColor 6%, transparent); }
`;
const IconTile = styled(Card)`
  width: 38px; height: 38px; flex: none;
  display: flex; justify-content: center; align-items: center; font-size: 23px;
`;
const StatNumber = styled(Heading)`
  font-variant-numeric: tabular-nums; letter-spacing: -.04em;
`;
const DateText = styled(Text)`
  line-height: 1.4;
`;
const formatCount = new Intl.NumberFormat('id-ID');
const formatDate = new Intl.DateTimeFormat('id-ID', { dateStyle: 'medium', timeZone: 'Asia/Jakarta' });
const formatTime = new Intl.DateTimeFormat('id-ID', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Jakarta' });

const metrics = [
  { key: 'published', label: 'Artikel terbit', note: 'Artikel yang telah dipublikasikan', icon: DocumentTextIcon, tone: 'positive' },
  { key: 'drafts', label: 'Draf artikel', note: 'Artikel baru atau perubahan belum terbit', icon: EditIcon, tone: 'caution' },
  { key: 'gallery', label: 'Foto galeri', note: 'Dokumentasi yang telah dipublikasikan', icon: ImagesIcon, tone: 'primary' },
  { key: 'testimonies', label: 'Testimoni', note: 'Ulasan yang telah dipublikasikan', icon: CommentIcon, tone: 'default' },
] as const;

const shortcuts: { type: string; label: string; caption: string; icon: ComponentType }[] = [
  { type: 'post', label: 'Artikel blog', caption: 'Tulis, sunting, dan terbitkan', icon: DocumentTextIcon },
  { type: 'gallery', label: 'Galeri dokumentasi', caption: 'Kelola foto kegiatan aqiqah', icon: ImagesIcon },
  { type: 'testimony', label: 'Testimoni', caption: 'Kelola ulasan pelanggan', icon: CommentIcon },
  { type: 'hero', label: 'Banner utama', caption: 'Kelola tampilan beranda', icon: ImageIcon },
  { type: 'category', label: 'Kategori artikel', caption: 'Atur topik dan kategori', icon: TagsIcon },
  { type: 'author', label: 'Penulis', caption: 'Kelola profil penulis', icon: UsersIcon },
];

function ArticleList({ entries, draft, loading }: { entries?: Article[]; draft: boolean; loading: boolean }) {
  return (
    <Card border radius={3} padding={4}>
      <Stack space={4}>
        <Flex align="center" justify="space-between" wrap="wrap" gap={2}>
          <Heading as="h3" size={1}>{draft ? 'Draf terbaru' : 'Artikel terbaru diperbarui'}</Heading>
          <Badge tone={draft ? 'caution' : 'positive'} mode="outline">{draft ? 'Belum terbit' : 'Terbit'}</Badge>
        </Flex>
        {entries === undefined ? (
          <Flex align="center" gap={3} paddingY={3}>
            {loading && <Spinner muted />}
            <Text muted size={1}>{loading ? 'Memuat artikel…' : 'Data belum tersedia.'}</Text>
          </Flex>
        ) : entries.length === 0 ? (
          <Card padding={4} radius={2} tone="transparent" border>
            <Stack space={3}>
              <Text muted size={1}>{draft ? 'Belum ada draf artikel.' : 'Belum ada artikel terbit.'}</Text>
              <Text size={1}><IntentLink intent="create" params={{ type: 'post' }}>Tulis artikel baru</IntentLink></Text>
            </Stack>
          </Card>
        ) : (
          <Stack space={1}>
            {entries.map((article) => (
              <RowLink key={article._id} intent="edit" params={{ id: article._id.replace(/^drafts\./, ''), type: 'post' }}>
                <Flex align="center" gap={3} padding={3}>
                  <IconTile radius={2} tone="transparent"><DocumentTextIcon /></IconTile>
                  <Box flex={1} style={{ minWidth: 0 }}>
                    <Stack space={2}>
                      <Text weight="medium" size={1} style={{ overflowWrap: 'anywhere' }}>{article.title || 'Artikel tanpa judul'}</Text>
                      <DateText muted size={1}>{formatDate.format(new Date(article._updatedAt))}</DateText>
                    </Stack>
                  </Box>
                  <Text muted size={2}><ChevronRightIcon /></Text>
                </Flex>
              </RowLink>
            ))}
          </Stack>
        )}
      </Stack>
    </Card>
  );
}

export function Overview() {
  const studioClient = useClient({ apiVersion: '2024-05-01' });
  const client = useMemo(() => studioClient.withConfig({ perspective: 'raw', useCdn: false }), [studioClient]);
  const { basePath } = useWorkspace();
  const [data, setData] = useState<OverviewData>();
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [updatedAt, setUpdatedAt] = useState<Date>();
  const [revision, setRevision] = useState(0);
  const refresh = useCallback(() => setRevision((value) => value + 1), []);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setFailed(false);
    client.fetch<OverviewData>(query, {}, { signal: controller.signal }).then(
      (response) => {
        if (controller.signal.aborted) return;
        setData(response); setUpdatedAt(new Date()); setLoading(false);
      },
      () => {
        if (controller.signal.aborted) return;
        setFailed(true); setLoading(false);
      },
    );
    return () => controller.abort();
  }, [client, revision]);

  const structurePath = (type: string) => `${basePath.replace(/\/$/, '')}/structure/${type}`;

  return (
    <Scroll>
      <Layout space={5} padding={[3, 4, 5, 6]}>
        <Hero>
          <Stack space={4}>
            <Kicker>Farhan Aqiqah · Studio</Kicker>
            <HeroTitle>Ringkasan konten</HeroTitle>
            <HeroDescription>Kelola artikel, dokumentasi, testimoni, dan tampilan website Farhan Aqiqah dari satu tempat.</HeroDescription>
            <Flex align="center" gap={3} wrap="wrap">
              <PrimaryLink intent="create" params={{ type: 'post' }}><AddDocumentIcon /> Tulis artikel</PrimaryLink>
              <SecondaryLink href="https://jasaqiqah.my.id/" target="_blank" rel="noopener noreferrer"><LaunchIcon /> Buka website</SecondaryLink>
            </Flex>
          </Stack>
        </Hero>

        <Stack space={3}>
          <Flex align="center" justify="space-between" wrap="wrap" gap={3}>
            <Stack space={2}>
              <Heading as="h2" size={2}>Status konten</Heading>
              <Text muted size={1} role="status">
                {loading ? 'Memuat data dari Studio…' : failed ? 'Pembaruan data gagal' : updatedAt ? `Diperbarui ${formatTime.format(updatedAt)} WIB` : 'Data dari Studio'}
              </Text>
            </Stack>
            <Button icon={RefreshIcon} text="Segarkan" mode="ghost" onClick={refresh} disabled={loading} />
          </Flex>
          {failed && (
            <Card tone="caution" padding={3} radius={2}>
              <Flex align="center" gap={3}>
                <InfoOutlineIcon />
                <Text size={1} role="alert">Data tidak dapat dimuat. {data ? 'Data sebelumnya masih ditampilkan. ' : ''}Coba segarkan kembali.</Text>
              </Flex>
            </Card>
          )}
          <Grid columns={[1, 2, 2, 4]} gap={3}>
            {metrics.map(({ key, label, note, icon: Icon, tone }) => (
              <Card border radius={3} padding={4} key={key}>
                <Stack space={4}>
                  <Flex align="center" justify="space-between">
                    <IconTile tone={tone} radius={2}><Icon /></IconTile>
                    {loading && !data && <Spinner muted />}
                  </Flex>
                  <Stack space={3}>
                    <StatNumber as="p" size={4}>{data ? formatCount.format(data[key]) : '—'}</StatNumber>
                    <Text size={2} weight="semibold">{label}</Text>
                    <Text muted size={1} style={{ lineHeight: 1.4 }}>{note}</Text>
                  </Stack>
                </Stack>
              </Card>
            ))}
          </Grid>
        </Stack>

        <Stack space={3}>
          <Heading as="h2" size={2}>Kelola website</Heading>
          <Grid columns={[1, 2, 2, 3]} gap={3}>
            {shortcuts.map(({ type, label, caption, icon: Icon }) => (
              <ShortcutLink key={type} href={structurePath(type)}>
                <Card border radius={3} padding={3}>
                  <Flex align="center" gap={3}>
                    <IconTile tone="transparent" radius={2}><Icon /></IconTile>
                    <Box flex={1} style={{ minWidth: 0 }}>
                      <Stack space={2}>
                        <Text weight="semibold" size={1}>{label}</Text>
                        <Text muted size={1} style={{ lineHeight: 1.4 }}>{caption}</Text>
                      </Stack>
                    </Box>
                    <Text muted size={2}><ChevronRightIcon /></Text>
                  </Flex>
                </Card>
              </ShortcutLink>
            ))}
          </Grid>
        </Stack>

        <Stack space={3}>
          <Heading as="h2" size={2}>Aktivitas artikel</Heading>
          <Grid columns={[1, 1, 2]} gap={3}>
            <ArticleList entries={data?.recent} draft={false} loading={loading} />
            <ArticleList entries={data?.recentDrafts} draft loading={loading} />
          </Grid>
        </Stack>

        <Flex align="center" gap={2} paddingBottom={3}>
          <Text muted size={1}><ClockIcon /></Text>
          <Text muted size={1} style={{ lineHeight: 1.4 }}>Ringkasan diambil dari dataset Studio, bukan metrik trafik Google.</Text>
        </Flex>
      </Layout>
    </Scroll>
  );
}
