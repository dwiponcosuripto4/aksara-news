import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Calendar, User, ArrowLeft, Share2, Printer, Twitter, Facebook } from 'lucide-react';
import { useAppState } from '../context/AppStateContext';
import { formatDate } from '../lib/utils';

const NewsDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { news } = useAppState();
  const navigate = useNavigate();

  const article = news.find(n => n.slug === slug);

  if (!article) {
    return (
      <div className="py-40 text-center">
        <h1 className="text-2xl font-bold mb-4">Berita tidak ditemukan</h1>
        <Link to="/news" className="text-blue-600 font-bold hover:underline">Kembali ke daftar berita</Link>
      </div>
    );
  }

  const relatedNews = news.filter(n => n.id !== article.id).slice(0, 3);

  return (
    <div className="pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center text-sm font-semibold text-gray-500 hover:text-blue-600 mb-8 transition-colors"
        >
          <ArrowLeft size={18} className="mr-2" /> Kembali
        </button>

        <div className="mb-10">
          <span className="px-3 py-1 bg-blue-100 text-blue-600 text-xs font-bold rounded-full uppercase tracking-wider mb-4 inline-block">
            {article.category}
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-6 tracking-tight">
            {article.title}
          </h1>
          
          <div className="flex flex-wrap items-center justify-between border-y border-gray-100 py-6 gap-4">
             <div className="flex items-center space-x-6">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center text-gray-500 mr-3">
                    <User size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900">{article.author}</p>
                    <p className="text-xs text-gray-500">Editor Aksara</p>
                  </div>
                </div>
                <div className="flex items-center text-sm text-gray-500">
                  <Calendar size={16} className="mr-2" />
                  {formatDate(article.publishDate)}
                </div>
             </div>

             <div className="flex items-center space-x-2">
                <button title="Print" className="p-2 hover:bg-gray-100 rounded-lg text-gray-500 transition-colors"><Printer size={18} /></button>
                <button title="Share" className="p-2 hover:bg-gray-100 rounded-lg text-gray-500 transition-colors"><Share2 size={18} /></button>
                <div className="h-6 w-px bg-gray-200 mx-2" />
                <button title="Twitter" className="p-2 hover:bg-gray-100 rounded-lg text-gray-500 transition-colors"><Twitter size={18} /></button>
                <button title="Facebook" className="p-2 hover:bg-gray-100 rounded-lg text-gray-500 transition-colors"><Facebook size={18} /></button>
             </div>
          </div>
        </div>

        <figure className="mb-12 rounded-3xl overflow-hidden aspect-video shadow-lg">
          <img 
            src={article.thumbnail} 
            alt={article.title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </figure>

        <div className="prose prose-lg max-w-none prose-blue text-gray-700 leading-relaxed mb-20">
          <div dangerouslySetInnerHTML={{ __html: article.content }} />
        </div>

        {/* Related News */}
        <div className="border-t border-gray-100 pt-16">
          <h3 className="text-2xl font-bold text-gray-900 mb-8">Berita Terkait</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {relatedNews.map((item, idx) => (
              <Link key={item.id} to={`/news/${item.slug}`} className="flex gap-4 group">
                <div className="w-24 h-24 rounded-xl overflow-hidden shrink-0">
                  <img src={item.thumbnail} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                </div>
                <div>
                   <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">{item.category}</span>
                   <h4 className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-2">{item.title}</h4>
                   <p className="text-xs text-gray-500 mt-1">{formatDate(item.publishDate)}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsDetail;
