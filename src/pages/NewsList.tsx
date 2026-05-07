import React from 'react';
import { useAppState } from '../context/AppStateContext';
import NewsCard from '../components/ui/NewsCard';
import { Search, Filter } from 'lucide-react';

const NewsList: React.FC = () => {
  const { news } = useAppState();
  const [searchTerm, setSearchTerm] = React.useState('');
  const [selectedCategory, setSelectedCategory] = React.useState('Semua');

  const categories = ['Semua', ...Array.from(new Set(news.map(n => n.category)))];

  const filteredNews = news.filter(n => {
    const matchesSearch = n.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          n.summary.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'Semua' || n.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Berita Terkini</h1>
        <p className="text-gray-500">Jelajahi informasi terbaru dari berbagai kategori di portal Aksara News.</p>
      </div>

      {/* Filter and Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
        <div className="flex flex-wrap gap-2">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                selectedCategory === cat 
                ? 'bg-blue-600 text-white shadow-md' 
                : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="relative max-w-xs w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="Cari berita..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
          />
        </div>
      </div>

      {filteredNews.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredNews.map((item, index) => (
            <NewsCard key={item.id} news={item} index={index} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-200">
           <Search size={48} className="mx-auto text-gray-300 mb-4" />
           <p className="text-gray-500 font-medium text-lg">Tidak ada berita yang ditemukan.</p>
           <button 
             onClick={() => { setSearchTerm(''); setSelectedCategory('Semua'); }}
             className="mt-4 text-blue-600 font-bold hover:underline"
           >
             Reset Filter
           </button>
        </div>
      )}
    </div>
  );
};

export default NewsList;
