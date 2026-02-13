// src/App.js
import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import Login from './components/Login';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider } from './components/AuthContext';
import Header from './components/Header';
import Checkout from './components/Checkout';
import './App.css';

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<ProtectedRoute><Header /><ProductList /></ProtectedRoute>} />
          <Route path="/cart" element={<ProtectedRoute><Header /><Cart /></ProtectedRoute>} />
          <Route path="/checkout" element={<Checkout/>} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;
