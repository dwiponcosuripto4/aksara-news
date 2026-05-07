import React from 'react';
import { useAppState } from '../../context/AppStateContext';
import { Newspaper, FileText, Users, Eye, TrendingUp, Calendar, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { formatDate } from '../../lib/utils';

const Dashboard: React.FC = () => {
  const { news, documents } = useAppState();

  const stats = [
    { name: 'Total Berita', value: news.length, icon: Newspaper, color: 'bg-blue-500' },
    { name: 'Dokumen Publik', value: documents.length, icon: FileText, color: 'bg-teal-500' },
    { name: 'Total Pengunjung', value: '8.5K', icon: Users, color: 'bg-purple-500' },
    { name: 'Rata-rata Baca', value: '4:20', icon: Eye, color: 'bg-amber-500' },
  ];

  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <motion.div
            key={stat.name}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`${stat.color} p-4 rounded-2xl text-white`}>
                <stat.icon size={24} />
              </div>
              <div className="flex items-center space-x-1 text-green-500 bg-green-50 px-2 py-1 rounded-full text-xs font-bold">
                <TrendingUp size={14} />
                <span>+12%</span>
              </div>
            </div>
            <p className="text-gray-500 text-sm font-medium">{stat.name}</p>
            <h3 className="text-3xl font-bold text-gray-900 mt-1">{stat.value}</h3>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent News Activity */}
        <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100">
           <div className="flex items-center justify-between mb-8">
             <h3 className="text-xl font-bold text-gray-900">Aktifitas Berita Terbaru</h3>
             <button className="text-sm font-bold text-blue-600 hover:underline">Lihat Semua</button>
           </div>
           <div className="space-y-6">
             {news.slice(0, 3).map((item) => (
               <div key={item.id} className="flex items-start justify-between">
                 <div className="flex space-x-4">
                    <div className="w-12 h-12 bg-gray-100 rounded-xl overflow-hidden shrink-0">
                       <img src={item.thumbnail} alt="" className="w-full h-full object-cover" />
                    </div>
                    <div>
                       <h4 className="font-bold text-gray-900 text-sm line-clamp-1">{item.title}</h4>
                       <p className="text-xs text-gray-500 mt-1 flex items-center">
                         <Calendar size={12} className="mr-1" />
                         {formatDate(item.publishDate)}
                       </p>
                    </div>
                 </div>
                 <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded-full uppercase">
                   Published
                 </span>
               </div>
             ))}
           </div>
        </div>

        {/* Recent Documents */}
        <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100">
           <div className="flex items-center justify-between mb-8">
             <h3 className="text-xl font-bold text-gray-900">Dokumen Terbaru</h3>
             <button className="text-sm font-bold text-blue-600 hover:underline">Lihat Semua</button>
           </div>
           <div className="space-y-6">
             {documents.slice(0, 3).map((item) => (
               <div key={item.id} className="flex items-center justify-between group cursor-pointer hover:bg-gray-50 p-2 -mx-2 rounded-xl transition-all">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center text-gray-400 group-hover:text-blue-600 transition-colors">
                       <FileText size={20} />
                    </div>
                    <div>
                       <h4 className="font-bold text-gray-900 text-sm line-clamp-1">{item.title}</h4>
                       <p className="text-xs text-gray-400 mt-0.5">{item.size} • {item.type}</p>
                    </div>
                  </div>
                  <ArrowUpRight size={18} className="text-gray-300 group-hover:text-blue-500 transition-colors" />
               </div>
             ))}
           </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
