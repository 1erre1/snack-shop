import { useState } from 'react'
import './App.css'
import { Soup, Donut, IceCreamCone, Popcorn, Cookie, Cherry } from "lucide-react";
import Header from "./components/Header";
import ProductCard from './components/ProductCard';
import Cart from './components/Cart';

export default function App() {

  const [cart, setCart] = useState([]);

  const products = [
    { id: 1, name: "Bubble Tea", price: 1, icon: Soup },
    { id: 2, name: "Donut", price: 2, icon: Donut },
    { id: 3, name: "Ice cream", price: 3, icon: IceCreamCone },
    { id: 4, name: "Popcorn", price: 4, icon: Popcorn },
    { id: 5, name: "Cookie", price: 5, icon: Cookie },
    { id: 6, name: "Cherries", price: 6, icon: Cherry }
  ];


  function addToCart(product) {
    setCart((prevCart) => {
      // const existingItem = prevCart.find(
      //   (item) => item.id === product.id
      // );

      if (prevCart.find((item) => item.id === product.id)) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, amount: item.amount + 1 } : item
        );
      };

      return [...prevCart, { ...product, amount: 1 }];
    });
  }

  function changeAmount(id, amount) {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id ? { ...item, amount } : item
      )
    );
  }

  function removeItem(id) {
    setCart(cart.filter((item) => item.id !== id));
  }

  return (

    <div className="min-h-screen bg-orange-50">
      <Header count={cart.length} />

      <section className="bg-orange-600 p-10 text-center text-white">
        <h2 className="text-4xl font-bold">Snacks for a good day</h2>
        <p>Pick your favorites</p>
      </section>

      <main className="grid gap-6 p-6 md:grid-cols-3">
        <section className="grid gap-4 sm:grid-cols-2 md:col-span-2">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              name={product.name}
              price={product.price}
              icon={product.icon}
              onAdd={() => addToCart(product)}
            />
          ))}
        </section>

        <Cart cart={cart} onRemove={removeItem} />
      </main>

      <footer className="p-6 text-center">Footer</footer>
    </div>
  );
}