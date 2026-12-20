import { useState } from 'react'
import './App.css'
import Header from "./components/Header";
import { Routes, Route } from "react-router";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import CartPage from './pages/CartPage';

export default function App() {

  const [cart, setCart] = useState([]);


  function addToCart(product) {
    setCart((prevCart) => {

      if (prevCart.find((item) => item.id === product.id)) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, amount: item.amount + 1 } : item
        );
      };

      return [...prevCart, { ...product, amount: 1 }];
    });
  }

  function removeItem(id) {
    setCart(cart.filter((item) => item.id !== id));
  }

  return (

    <div className="min-h-screen flex flex-col">
      <Header count={cart.reduce((total, item) => total + item.amount, 0)} />

      <Routes>
        <Route path="" element={<Home />} />
        <Route path="/shop"element={<Shop addToCart={addToCart} />}/>
        <Route path="/cart" element={<CartPage cart={cart} removeItem={removeItem} />} />
      </Routes>

      <footer className="w-full border-t bg-white text-center p-6 mt-auto">&copy; 2026, Denji's Fridge.</footer>
    </div>
  );
}

// footer {
//   position: fixed;
//   bottom: 0;
//   left: 0;
//   width: 100%;
// }