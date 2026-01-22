import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import { AuthProvider } from "./context/AuthContext";

// Components
import Header from "./components/Header";
import Footer from "./components/Footer";

// Pages
import ProductListing from "./pages/ProductListing";
import AddProduct from "./pages/admin/AddProduct";
import Signup from "./pages/SignUp";
import Login from "./pages/Login";
import Cart from "./pages/Cart";
import AdminLogin from "./pages/AdminLogin";

export default function App() {
  const [isAdmin, setIsAdmin] = useState(false); // Track admin login

  return (
    <AuthProvider>
      <BrowserRouter>
        {/* Header */}
        <Header isAdmin={isAdmin} />

        {/* Routes */}
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<ProductListing isAdmin={isAdmin} />} />
          <Route path="/products" element={<ProductListing isAdmin={isAdmin} />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/login" element={<Login setIsAdmin={setIsAdmin} />} />
          <Route path="/signup" element={<Signup setIsAdmin={setIsAdmin} />} />

          {/* Admin routes */}
          <Route
            path="/admin"
            element={
              isAdmin ? <ProductListing isAdmin={isAdmin} /> : <AdminLogin setIsAdmin={setIsAdmin} />
            }
          />
          <Route
            path="/admin/add-product"
            element={isAdmin ? <AddProduct /> : <AdminLogin setIsAdmin={setIsAdmin} />}
          />
        </Routes>

        {/* Footer */}
        <Footer />
      </BrowserRouter>
    </AuthProvider>
  );
}
