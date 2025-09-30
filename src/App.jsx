import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { ProductProvider } from "./data/products";
import './App.css';
import { CartProvider } from "./context/CartContext";
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Products from './pages/Products';
import Footer from './components/Footer';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Cart from "./pages/Cart";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <ProductProvider>
        <CartProvider>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products/:id" element={<Products />} />
            <Route path="/cart" element={<Cart />} />
          </Routes>
        </CartProvider>
      </ProductProvider>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
