import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppStateProvider } from './context/AppStateContext';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/layout/Layout';
import AdminLayout from './components/layout/AdminLayout';

// Public Pages
import Home from './pages/Home';
import NewsList from './pages/NewsList';
import NewsDetail from './pages/NewsDetail';
import Documents from './pages/Documents';
import Login from './pages/Login';

// Admin Pages
import Dashboard from './pages/admin/Dashboard';
import ManageNews from './pages/admin/ManageNews';
import ManageDocuments from './pages/admin/ManageDocuments';

// Placeholder Pages
const About = () => <div className="py-20 max-w-4xl mx-auto px-4"><h1 className="text-4xl font-bold mb-6">Tentang Kami</h1><p className="text-gray-600 leading-relaxed">Aksara News adalah platform informasi publik digital yang didirikan untuk memperkuat transparansi dan mempercepat penyebaran informasi resmi kepada masyarakat secara akurat dan tepercaya.</p></div>;
const Contact = () => <div className="py-20 max-w-4xl mx-auto px-4"><h1 className="text-4xl font-bold mb-6">Hubungi Kami</h1><p className="text-gray-600">Email: redaksi@aksaranews.id<br/>Telepon: +62 21 1234 5678</p></div>;

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <AppStateProvider>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="news" element={<NewsList />} />
              <Route path="news/:slug" element={<NewsDetail />} />
              <Route path="documents" element={<Documents />} />
              <Route path="about" element={<About />} />
              <Route path="contact" element={<Contact />} />
              <Route path="login" element={<Login />} />
            </Route>

            {/* Admin Routes */}
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<Dashboard />} />
              <Route path="news" element={<ManageNews />} />
              <Route path="documents" element={<ManageDocuments />} />
            </Route>

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AppStateProvider>
      </AuthProvider>
    </Router>
  );
}
