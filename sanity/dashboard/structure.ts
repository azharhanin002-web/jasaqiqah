import type { StructureResolver } from 'sanity/structure';
import { CommentIcon, DocumentTextIcon, ImageIcon, ImagesIcon, TagsIcon, UsersIcon } from '@sanity/icons';

const knownTypes = ['post', 'gallery', 'testimony', 'hero', 'category', 'author'];

export const contentStructure: StructureResolver = (S) =>
  S.list().title('Konten website').items([
    S.documentTypeListItem('post').title('Artikel blog').icon(DocumentTextIcon),
    S.documentTypeListItem('gallery').title('Galeri dokumentasi').icon(ImagesIcon),
    S.documentTypeListItem('testimony').title('Testimoni').icon(CommentIcon),
    S.documentTypeListItem('hero').title('Banner utama').icon(ImageIcon),
    S.divider(),
    S.documentTypeListItem('category').title('Kategori artikel').icon(TagsIcon),
    S.documentTypeListItem('author').title('Penulis').icon(UsersIcon),
    ...S.documentTypeListItems().filter((item) => !knownTypes.includes(item.getId() ?? '')),
  ]);
