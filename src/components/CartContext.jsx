
import { createContext, useState } from 'react';

export const CartContext = createContext();

const initialProducts = [
  { id: 1, name: 'Jacket', price: 1200000, image: '/imags/dors.jpg', stock: 8 },
  { id: 2, name: 'Glasses', price: 450000, image: '/imags/glas.jpg', stock: 12 },
  { id: 3, name: 'Watch', price: 2500000, image: '/imags/sat.jpg', stock: 5 },
  { id: 4, name: 'Shoes ', price: 1800000, image: '/imags/shose1.jpg', stock: 10 },
  { id: 5, name: 'Shoes ', price: 2000000, image: '/imags/shose2.jpg', stock: 7 },
  { id: 6, name: 'Bag', price: 950000, image: '/imags/bag.jpg', stock: 4 },
  { id: 7, name: 'Cap', price: 350000, image: '/imags/cap.jpg', stock: 15 },
  { id: 8, name: 'Laptop', price: 25000000, image: '/imags/laptop.jpg', stock: 10 },
  { id: 9, name: 'Mirror', price: 750000, image: '/imags/mirror.jpg', stock: 6 },
  { id: 10, name: 'iPhone', price: 45000000, image: '/imags/iphone.jpg', stock: 2 },
];

export function CartProvider({ children }) {
  const [products, setProducts] = useState(initialProducts);
  const [cartItem, setCartItem] = useState([]);
  const addToCart = (product, quantity = 1) => {
    const availableProduct = products.find(
      (item) => item.id === product.id
    );
    if (!availableProduct || quantity <= 0 || quantity > availableProduct.stock) {
      return false;
    }
    setProducts((currentProducts) =>
      currentProducts.map((item) =>
        item.id === product.id
          ? { ...item, stock: item.stock - quantity }
          : item
      )
    );

    setCartItem((currentItems) => {
      const existingProduct = currentItems.find(
        (item) => item.id === product.id
      );
      if (existingProduct) {
        return currentItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [
        ...currentItems,
        { ...product, quantity },
      ];
    });
    return true;
  };

  return (
    <CartContext.Provider
      value={{
        products,
        setProducts,
        cartItem,
        addToCart,
        setCartItem,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
