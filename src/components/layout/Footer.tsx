import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Youtube, ArrowUpRight } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 text-sm">
          {/* Brand Info */}
          <div className="col-span-1 md:col-span-1">
             <Link to="/" className="flex items-center space-x-2 text-white mb-6">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center font-bold text-lg">
                A
              </div>
              <span className="text-xl font-bold tracking-tight">AksaraNews</span>
            </Link>
            <p className="leading-relaxed mb-6">
              Portal informasi tepercaya yang menyajikan berita terkini dan dokumen publik secara transparan untuk masyarakat Indonesia.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-blue-500 transition-colors"><Facebook size={20} /></a>
              <a href="#" className="hover:text-blue-500 transition-colors"><Twitter size={20} /></a>
              <a href="#" className="hover:text-blue-500 transition-colors"><Instagram size={20} /></a>
              <a href="#" className="hover:text-blue-500 transition-colors"><Youtube size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-span-1">
            <h3 className="text-white font-semibold text-base mb-6">Navigasi Cepat</h3>
            <ul className="space-y-4">
              <li><Link to="/" className="hover:text-white transition-colors flex items-center">Beranda</Link></li>
              <li><Link to="/news" className="hover:text-white transition-colors flex items-center">Berita Terkini</Link></li>
              <li><Link to="/documents" className="hover:text-white transition-colors flex items-center">Dokumen Publik</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors flex items-center">Tentang Kami</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors flex items-center">Hubungi Kami</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="col-span-1">
            <h3 className="text-white font-semibold text-base mb-6">Informasi Kontak</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin size={18} className="mr-3 text-blue-500 shrink-0" />
                <span>Jl. Aksara Utama No. 88, Jakarta Selatan, Indonesia</span>
              </li>
              <li className="flex items-center">
                <Phone size={18} className="mr-3 text-blue-500 shrink-0" />
                <span>+62 21 1234 5678</span>
              </li>
              <li className="flex items-center">
                <Mail size={18} className="mr-3 text-blue-500 shrink-0" />
                <span>redaksi@aksaranews.id</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="col-span-1">
            <h3 className="text-white font-semibold text-base mb-6">Buletin Berita</h3>
            <p className="mb-4">Dapatkan update berita terbaru langsung di email Anda.</p>
            <form className="flex flex-col space-y-2">
              <input 
                type="email" 
                placeholder="Alamat Email"
                className="bg-gray-800 border-none rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-blue-500"
              />
              <button 
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-4 py-2 font-medium transition-colors"
              >
                Berlangganan
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-xs opacity-70">
          <p>&copy; {new Date().getFullYear()} Aksara News. Hak Cipta Dilindungi.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="/privacy" className="hover:text-white">Kebijakan Privasi</Link>
            <Link to="/terms" className="hover:text-white">Syarat & Ketentuan</Link>
            <Link to="/sitemap" className="hover:text-white">Peta Situs</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
