import React, { createContext, useContext, useState, useEffect } from 'react';
import { News, PublicDocument } from '../types';
import { DUMMY_NEWS, DUMMY_DOCUMENTS } from '../data/dummy';

interface AppState {
  news: News[];
  documents: PublicDocument[];
  addNews: (n: News) => void;
  updateNews: (n: News) => void;
  deleteNews: (id: string) => void;
  addDocument: (d: PublicDocument) => void;
  updateDocument: (d: PublicDocument) => void;
  deleteDocument: (id: string) => void;
}

const AppStateContext = createContext<AppState | undefined>(undefined);

export const AppStateProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [news, setNews] = useState<News[]>(() => {
    const saved = localStorage.getItem('aksara_news');
    return saved ? JSON.parse(saved) : DUMMY_NEWS;
  });

  const [documents, setDocuments] = useState<PublicDocument[]>(() => {
    const saved = localStorage.getItem('aksara_docs');
    return saved ? JSON.parse(saved) : DUMMY_DOCUMENTS;
  });

  useEffect(() => {
    localStorage.setItem('aksara_news', JSON.stringify(news));
  }, [news]);

  useEffect(() => {
    localStorage.setItem('aksara_docs', JSON.stringify(documents));
  }, [documents]);

  const addNews = (n: News) => setNews([n, ...news]);
  const updateNews = (n: News) => setNews(news.map(item => item.id === n.id ? n : item));
  const deleteNews = (id: string) => setNews(news.filter(item => item.id !== id));

  const addDocument = (d: PublicDocument) => setDocuments([d, ...documents]);
  const updateDocument = (d: PublicDocument) => setDocuments(documents.map(item => item.id === d.id ? d : item));
  const deleteDocument = (id: string) => setDocuments(documents.filter(item => item.id !== id));

  return (
    <AppStateContext.Provider value={{ 
      news, 
      documents, 
      addNews, 
      updateNews, 
      deleteNews, 
      addDocument, 
      updateDocument, 
      deleteDocument 
    }}>
      {children}
    </AppStateContext.Provider>
  );
};

export const useAppState = () => {
  const context = useContext(AppStateContext);
  if (!context) throw new Error('useAppState must be used within AppStateProvider');
  return context;
};
