
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Header from './components/Header';
import Products from './components/product';
import BannerSlider from './components/BannerSlider';
import Cart from './components/Cart';
import Login from './components/Login';
import Footer from './components/Footer';

import { CartProvider } from './components/CartContext';

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Header />

        <Routes>
          <Route
            path="/"
            element={
              <>
                <BannerSlider />
                <Products />
                <Footer />
              </>
            }
          />

          <Route path="/cart" element={<Cart />} />

          <Route path="/login" element={<Login />} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;
