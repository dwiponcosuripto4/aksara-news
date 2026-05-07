import { News, PublicDocument } from '../types';

export const DUMMY_NEWS: News[] = [
  {
    id: '1',
    title: 'Transformasi Digital di Sektor Publik Menuju Efisiensi Maksimal',
    slug: 'transformasi-digital-sektor-publik',
    category: 'Teknologi',
    summary: 'Pemerintah meluncurkan inisiatif baru untuk mendigitalisasi layanan masyarakat guna meningkatkan transparansi dan kecepatan layanan.',
    content: '<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p><p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>',
    thumbnail: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=800',
    author: 'Admin',
    publishDate: '2026-05-01'
  },
  {
    id: '2',
    title: 'Laporan Keuangan Kuartal I Menunjukkan Pertumbuhan Positif',
    slug: 'laporan-keuangan-kuartal-1',
    category: 'Ekonomi',
    summary: 'Pertumbuhan ekonomi daerah meningkat sebesar 5.2% didorong oleh sektor UMKM dan pariwisata yang mulai bangkit.',
    content: '<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>',
    thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
    author: 'Redaksi',
    publishDate: '2026-05-03'
  },
  {
    id: '3',
    title: 'Agenda Pembangunan Infrastruktur Hijau Tahun 2026',
    slug: 'pembangunan-infrastruktur-hijau',
    category: 'Lingkungan',
    summary: 'Rencana pembangunan jembatan dan jalan raya akan mengusung konsep ramah lingkungan dengan meminimalisir dampak ekosistem.',
    content: '<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>',
    thumbnail: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&q=80&w=800',
    author: 'Admin',
    publishDate: '2026-05-05'
  }
];

export const DUMMY_DOCUMENTS: PublicDocument[] = [
  {
    id: 'd1',
    title: 'Rencana Kerja Pemerintah 2026',
    category: 'Regulasi',
    type: 'PDF',
    size: '2.4 MB',
    uploadDate: '2026-04-15',
    url: '#'
  },
  {
    id: 'd2',
    title: 'Laporan Akuntabilitas Kinerja Satuan Kerja',
    category: 'Laporan',
    type: 'PDF',
    size: '1.8 MB',
    uploadDate: '2026-04-20',
    url: '#'
  },
  {
    id: 'd3',
    title: 'Panduan Layanan Publik Digital',
    category: 'Panduan',
    type: 'DOC',
    size: '850 KB',
    uploadDate: '2026-05-01',
    url: '#'
  }
];
