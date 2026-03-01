/**
 * Página principal con catálogo y carrito.
 * Maneja cartItems con useState. Funciones agregar y eliminar productos.
 */
import { useState, useRef, useEffect } from 'react';
import { useProducts } from '../hooks/useProducts';
import Header from '../components/Header';
import ProductList from '../components/ProductList';
import Cart from '../components/Cart';

function Home() {
  const { products, loading, error } = useProducts();
  const [cartItems, setCartItems] = useState([]);
  const [showingCart, setShowingCart] = useState(false);
  const cartRef = useRef(null);

  useEffect(() => {
    if (showingCart && cartRef.current) {
      cartRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [showingCart]);

  /**
   * Agrega producto al carrito.
   * Si ya existe, incrementa cantidad.
   */
  const handleAddToCart = (product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  /**
   * Elimina producto del carrito por id.
   */
  const handleRemoveFromCart = (productId) => {
    setCartItems((prev) => prev.filter((item) => item.id !== productId));
  };

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="app-layout">
      <Header cartCount={cartCount} onViewChange={setShowingCart} />
      <main className="main-content">
        <div className="content-panel catalog-panel">
          {loading && <p className="loading">Cargando productos...</p>}
          {error && <p className="error">{error}</p>}
          {!loading && !error && (
            <ProductList
              products={products}
              cartItems={cartItems}
              onAddToCart={handleAddToCart}
              onRemoveFromCart={handleRemoveFromCart}
            />
          )}
        </div>
        <div
          id="cart-section"
          ref={cartRef}
          className={`content-panel cart-panel ${showingCart ? 'highlighted' : ''}`}
        >
          <Cart cartItems={cartItems} onRemove={handleRemoveFromCart} />
        </div>
      </main>
    </div>
  );
}

export default Home;
