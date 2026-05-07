import React from 'react';
import { ArrowRight, Newspaper, FileText, Users, TrendingUp, Download, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { useAppState } from '../context/AppStateContext';
import NewsCard from '../components/ui/NewsCard';
import DocumentCard from '../components/ui/DocumentCard';

const Home: React.FC = () => {
  const { news, documents } = useAppState();

  const categories = [
    { name: 'Teknologi', count: 12, icon: '💻' },
    { name: 'Ekonomi', count: 8, icon: '📈' },
    { name: 'Nasional', count: 24, icon: '🇮🇩' },
    { name: 'Pendidikan', count: 5, icon: '🎓' },
    { name: 'Kesehatan', count: 7, icon: '🏥' },
  ];

  return (
    <div className="pb-20">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center overflow-hidden bg-gray-900">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&q=80&w=2000" 
            alt="Hero background"
            className="w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-900/60 to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center space-x-2 px-3 py-1 bg-blue-600/20 text-blue-400 rounded-full text-xs font-bold uppercase tracking-widest mb-6 border border-blue-600/30">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              <span>Berita Utama Terkini</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight mb-6">
              Akses Informasi Publik <br />
              <span className="text-blue-500">Secara Modern & Transparan.</span>
            </h1>
            <p className="text-lg text-gray-300 mb-10 leading-relaxed max-w-xl">
              Portal berita resmi yang mengintegrasikan informasi aktual dengan keterbukaan data melalui akses dokumen publik yang mudah.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <Link 
                to="/news"
                className="inline-flex items-center justify-center px-8 py-4 bg-blue-600 text-white rounded-full font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/30 group"
              >
                Lihat Berita Terbaru
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link 
                to="/documents"
                className="inline-flex items-center justify-center px-8 py-4 bg-white/10 text-white backdrop-blur-md border border-white/20 rounded-full font-bold hover:bg-white hover:text-gray-900 transition-all font-sans"
              >
                Unduh Dokumen Publik
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white py-12 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <p className="text-3xl font-bold text-gray-900">1,240+</p>
              <p className="text-sm text-gray-500 font-medium">Berita Dirilis</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-gray-900">450+</p>
              <p className="text-sm text-gray-500 font-medium">Dokumen Publik</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-gray-900">85K</p>
              <p className="text-sm text-gray-500 font-medium">Pengunjung Bulanan</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-gray-900">100%</p>
              <p className="text-sm text-gray-500 font-medium">Transparansi Informasi</p>
            </div>
          </div>
        </div>
      </section>

      {/* Latest News Grid */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <span className="text-blue-600 font-bold uppercase tracking-widest text-xs mb-2 block">News & Updates</span>
            <h2 className="text-4xl font-bold text-gray-900 tracking-tight">Berita Terkini</h2>
          </div>
          <Link to="/news" className="hidden sm:flex items-center text-sm font-bold text-blue-600 hover:text-blue-700">
            Lihat Semua Berita <ArrowRight size={18} className="ml-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {news.slice(0, 3).map((item, index) => (
            <NewsCard key={item.id} news={item} index={index} />
          ))}
        </div>

        {/* Other Categories */}
        <div className="bg-gray-900 rounded-3xl p-10 md:p-16 flex flex-col items-center">
             <div className="text-center mb-12 max-w-2xl">
               <h3 className="text-3xl font-bold text-white mb-4">Eksplorasi Kategori Informasi</h3>
               <p className="text-gray-400">Temukan berita dan dokumen publik berdasarkan topik yang Anda minati melalui klasifikasi informasi kami.</p>
             </div>
             <div className="flex flex-wrap justify-center gap-4">
                {categories.map((cat) => (
                  <Link 
                    key={cat.name}
                    to={`/news?category=${cat.name}`}
                    className="flex flex-col items-center justify-center p-6 bg-white/5 border border-white/10 rounded-2xl hover:bg-blue-600 transition-all w-32 md:w-40 group"
                  >
                    <span className="text-3xl mb-3 group-hover:scale-110 transition-transform">{cat.icon}</span>
                    <span className="text-white font-semibold text-sm">{cat.name}</span>
                    <span className="text-xs text-gray-500 mt-1">{cat.count} Artikel</span>
                  </Link>
                ))}
             </div>
        </div>
      </section>

      {/* Documents Section */}
      <section className="py-24 bg-blue-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div className="space-y-8">
              <div>
                <span className="text-blue-600 font-bold uppercase tracking-widest text-xs mb-2 block">Information Gateway</span>
                <h2 className="text-4xl font-bold text-gray-900 tracking-tight mb-6">Pusat Dokumen & <br /> Informasi Publik</h2>
                <p className="text-gray-600 leading-relaxed max-w-md">
                  Kami mengedepankan prinsip keterbukaan informasi publik sesuai dengan regulasi yang berlaku. Berikut adalah rilisan dokumen terbaru kami.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {documents.slice(0, 3).map((doc, index) => (
                  <DocumentCard key={doc.id} doc={doc} index={index} />
                ))}
              </div>

              <Link 
                to="/documents"
                className="inline-flex items-center px-6 py-3 bg-white border border-gray-200 rounded-xl font-semibold text-gray-900 hover:border-blue-600 hover:text-blue-600 transition-all shadow-sm"
              >
                Telusuri Semua Dokumen <ArrowRight size={18} className="ml-2" />
              </Link>
            </div>

            <div className="relative">
               <div className="absolute inset-0 bg-blue-600 rounded-3xl rotate-3 opacity-10" />
               <div className="relative bg-white p-8 rounded-3xl shadow-xl shadow-blue-900/5 border border-gray-100">
                  <div className="flex items-center justify-between mb-8">
                    <h3 className="font-bold text-gray-900">Jenis Dokumen Publik</h3>
                    <TrendingUp className="text-blue-600" size={24} />
                  </div>
                  <div className="space-y-6">
                    {[
                      { name: 'Regulasi Pemerintah', percentage: 45, color: 'bg-blue-600' },
                      { name: 'Laporan Keuangan', percentage: 30, color: 'bg-teal-500' },
                      { name: 'Arsip Pengumuman', percentage: 15, color: 'bg-amber-500' },
                      { name: 'Dokumen Lainnya', percentage: 10, color: 'bg-indigo-500' },
                    ].map((item) => (
                      <div key={item.name}>
                        <div className="flex justify-between items-center text-sm mb-2">
                          <span className="text-gray-700 font-medium">{item.name}</span>
                          <span className="text-gray-900 font-bold">{item.percentage}%</span>
                        </div>
                        <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                          <div className={`h-full ${item.color}`} style={{ width: `${item.percentage}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-8 pt-8 border-t border-gray-50 flex items-center justify-center">
                    <p className="text-xs text-center text-gray-400">
                      Seluruh data dokumen telah diverifikasi dan aman untuk diunduh secara publik.
                    </p>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="relative bg-blue-600 rounded-[2.5rem] p-10 md:p-20 overflow-hidden text-center shadow-2xl shadow-blue-600/30">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-400/20 rounded-full -ml-32 -mb-32 blur-3xl" />
          
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Butuh Informasi Lebih Lanjut Mengenai Kami?</h2>
            <p className="text-lg text-blue-100 mb-10 leading-relaxed font-sans">
              Tim redaksi dan layanan publik kami siap membantu Anda mendapatkan informasi yang Anda butuhkan secara transparan.
            </p>
            <Link 
              to="/contact"
              className="inline-flex items-center px-10 py-4 bg-white text-blue-600 rounded-full font-bold hover:bg-gray-50 transition-all text-lg shadow-xl"
            >
              Hubungi Kami Sekarang <ArrowRight className="ml-2" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
