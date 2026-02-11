import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Dashboard from '@pages/Dashboard';
import Home from '@pages/Home';
import Jobs from '@pages/Jobs';
import Products from '@pages/Products';
import Brands from '@pages/Brands';
import Login from '@pages/Login';
import Logs from '@pages/Logs';
import Mappings from '@pages/Mappings';
import ProductDetail from '@pages/ProductDetail';
import Settings from '@pages/Settings';
import Analytics from '@pages/Analytics';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/products" element={<Products />} />
      <Route path="/jobs" element={<Jobs />} />
      <Route path="/brands" element={<Brands />} />
      <Route path="/mappings" element={<Mappings />} />
      <Route path="/analytics" element={<Analytics />} />
      <Route path="/logs" element={<Logs />} />
      <Route path="/settings" element={<Settings />} />
      <Route path="/login" element={<Login />} />
      <Route path="/productdetail" element={<ProductDetail />} />
    </Routes>
  );
}

export default App;
