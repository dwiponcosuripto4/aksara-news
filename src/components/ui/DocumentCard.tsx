import React from 'react';
import { FileText, Download, Calendar, Tag } from 'lucide-react';
import { motion } from 'motion/react';
import { PublicDocument } from '../../types';
import { formatDate } from '../../lib/utils';

interface DocumentCardProps {
  doc: PublicDocument;
  index: number;
}

const DocumentCard: React.FC<DocumentCardProps> = ({ doc, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05 }}
      viewport={{ once: true }}
      className="flex items-center justify-between p-4 bg-white rounded-xl border border-gray-100 hover:border-blue-200 hover:bg-blue-50/30 transition-all group"
    >
      <div className="flex items-center space-x-4">
        <div className="p-3 bg-gray-50 rounded-lg group-hover:bg-blue-100 transition-colors">
          <FileText className="text-gray-400 group-hover:text-blue-600" size={24} />
        </div>
        <div>
          <h4 className="font-semibold text-gray-900 line-clamp-1">{doc.title}</h4>
          <div className="flex items-center text-xs text-gray-500 mt-1 space-x-3">
            <span className="flex items-center bg-gray-100 px-2 py-0.5 rounded uppercase font-bold text-[10px] tracking-wide">
              {doc.type}
            </span>
            <span className="flex items-center">
              <Calendar size={12} className="mr-1" />
              {formatDate(doc.uploadDate)}
            </span>
            <span className="flex items-center">
              <Tag size={12} className="mr-1" />
              {doc.category}
            </span>
            <span className="text-gray-400 font-medium">({doc.size})</span>
          </div>
        </div>
      </div>
      <a 
        href={doc.url}
        className="p-2 text-gray-400 hover:text-blue-600 transition-colors"
        title="Download Dokumen"
      >
        <Download size={20} />
      </a>
    </motion.div>
  );
};

export default DocumentCard;
