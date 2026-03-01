/**
 * Header con toggle interactivo (useState).
 * Alterna entre vista "Catálogo" y "Carrito".
 * El texto del botón cambia según el estado y muestra contador de items.
 */
import { useState } from 'react';

function Header({ cartCount, onViewChange }) {
  const [showingCart, setShowingCart] = useState(false);

  const handleToggle = () => {
    const newValue = !showingCart;
    setShowingCart(newValue);
    onViewChange(newValue);
  };

  return (
    <header className="header">
      <h1>eCommerce Simple</h1>
      <button
        type="button"
        className="btn btn-toggle"
        onClick={handleToggle}
        aria-pressed={showingCart}
      >
        {showingCart
          ? 'Volver al catálogo'
          : `Ver carrito (${cartCount})`}
      </button>
    </header>
  );
}

export default Header;
