/**
 * Componente del carrito.
 * Muestra lista de items, subtotal por item y total final.
 * Renderizado condicional: si está vacío muestra EmptyState.
 */
import CartItem from './CartItem';
import EmptyState from './EmptyState';

function Cart({ cartItems, onRemove }) {
  const formatter = new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: 'CLP',
  });

  // Cálculo del total: suma de (precio * cantidad) de cada item
  const total = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  if (cartItems.length === 0) {
    return (
      <div className="cart">
        <h2>Carrito</h2>
        <EmptyState message="Tu carrito está vacío. Agrega productos desde el catálogo." />
      </div>
    );
  }

  return (
    <div className="cart">
      <h2>Carrito</h2>
      <ul className="cart-list">
        {cartItems.map((item) => (
          <li key={item.id}>
            <CartItem item={item} onRemove={onRemove} />
          </li>
        ))}
      </ul>
      <div className="cart-total">
        <strong>Total:</strong> {formatter.format(total)}
      </div>
    </div>
  );
}

export default Cart;
