import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, User, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { News } from '../../types';
import { formatDate } from '../../lib/utils';

interface NewsCardProps {
  news: News;
  index: number;
}

const NewsCard: React.FC<NewsCardProps> = ({ news, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col h-full"
    >
      <Link to={`/news/${news.slug}`} className="relative h-48 overflow-hidden aspect-video">
        <img 
          src={news.thumbnail} 
          alt={news.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-blue-600 text-white text-xs font-semibold rounded-full uppercase tracking-wider">
            {news.category}
          </span>
        </div>
      </Link>
      
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center text-xs text-gray-500 mb-3 space-x-4">
          <div className="flex items-center">
            <Calendar size={14} className="mr-1" />
            {formatDate(news.publishDate)}
          </div>
          <div className="flex items-center">
            <User size={14} className="mr-1" />
            {news.author}
          </div>
        </div>
        
        <h3 className="text-lg font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-blue-600 transition-colors">
          <Link to={`/news/${news.slug}`}>
            {news.title}
          </Link>
        </h3>
        
        <p className="text-gray-600 text-sm mb-6 line-clamp-3">
          {news.summary}
        </p>
        
        <div className="mt-auto pt-4 border-t border-gray-50">
          <Link 
            to={`/news/${news.slug}`}
            className="inline-flex items-center text-sm font-semibold text-blue-600 hover:text-blue-700 group/btn"
          >
            Baca Selengkapnya
            <ArrowRight size={16} className="ml-1 group-hover/btn:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default NewsCard;
