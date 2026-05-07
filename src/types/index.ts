export interface News {
  id: string;
  title: string;
  slug: string;
  category: string;
  summary: string;
  content: string;
  thumbnail: string;
  author: string;
  publishDate: string;
}

export interface PublicDocument {
  id: string;
  title: string;
  category: string;
  type: 'PDF' | 'DOC' | 'XLS' | 'OTHER';
  size: string;
  uploadDate: string;
  url: string;
}

export interface User {
  id: string;
  username: string;
  role: 'admin' | 'editor';
}
