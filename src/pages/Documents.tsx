import React from 'react';
import { useAppState } from '../context/AppStateContext';
import DocumentCard from '../components/ui/DocumentCard';
import { Search, Download, Info, FileText } from 'lucide-react';

const Documents: React.FC = () => {
  const { documents } = useAppState();
  const [searchTerm, setSearchTerm] = React.useState('');
  const [selectedCategory, setSelectedCategory] = React.useState('Semua');

  const categories = ['Semua', ...Array.from(new Set(documents.map(d => d.category)))];

  const filteredDocs = documents.filter(d => {
    const matchesSearch = d.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'Semua' || d.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-12 max-w-3xl">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Dokumen Publik</h1>
        <p className="text-gray-500 leading-relaxed">
          Akses dokumen resmi pemerintah, laporan kerja, dan regulasi terkini. Kami berkomitmen untuk menyediakan data yang akurat dan mudah diakses bagi seluruh lapisan masyarakat.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
        {/* Sidebar Filters */}
        <div className="lg:col-span-1 space-y-8">
           <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input 
                type="text" 
                placeholder="Cari dokumen..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none shadow-sm"
              />
           </div>

           <div>
              <h3 className="font-bold text-gray-900 mb-4 px-1">Kategori Dokumen</h3>
              <div className="space-y-1">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                      selectedCategory === cat 
                      ? 'bg-blue-600 text-white shadow-md' 
                      : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
           </div>

           <div className="bg-blue-600 rounded-3xl p-6 text-white text-center">
              <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                 <Download size={24} />
              </div>
              <h4 className="font-bold mb-2">Panduan Download</h4>
              <p className="text-xs text-blue-100">Semua dokumen tersedia dalam format PDF atau Word berkualitas tinggi.</p>
           </div>
        </div>

        {/* Document List */}
        <div className="lg:col-span-3">
           <div className="bg-white rounded-[2rem] border border-gray-100 shadow-sm overflow-hidden p-8">
              <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-50">
                <div className="flex items-center space-x-2">
                   <h2 className="font-bold text-xl text-gray-900">Daftar Dokumen</h2>
                   <span className="bg-blue-50 text-blue-600 px-2 py-0.5 rounded-lg text-xs font-bold leading-none">{filteredDocs.length} File</span>
                </div>
                <div className="flex items-center text-xs text-gray-400">
                   <Info size={14} className="mr-1" />
                   Diperbarui secara berkala
                </div>
              </div>

              {filteredDocs.length > 0 ? (
                <div className="space-y-3">
                  {filteredDocs.map((doc, index) => (
                    <DocumentCard key={doc.id} doc={doc} index={index} />
                  ))}
                </div>
              ) : (
                <div className="py-20 text-center">
                   <FileText size={48} className="mx-auto text-gray-200 mb-4" />
                   <p className="text-gray-500 font-medium tracking-tight">Tidak ada dokumen di kategori ini.</p>
                </div>
              )}
           </div>
        </div>
      </div>
    </div>
  );
};

export default Documents;
