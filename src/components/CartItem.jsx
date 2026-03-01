/**
 * Componente para cada item del carrito.
 * Muestra producto, cantidad, subtotal (precio * cantidad) y botón eliminar.
 */
function CartItem({ item, onRemove }) {
  const subtotal = item.price * item.quantity;
  const formatter = new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: 'CLP',
  });

  return (
    <div className="cart-item">
      <div className="cart-item-info">
        <span className="cart-item-name">{item.name}</span>
        <span className="cart-item-details">
          {formatter.format(item.price)} × {item.quantity}
        </span>
      </div>
      <div className="cart-item-actions">
        <span className="cart-item-subtotal">{formatter.format(subtotal)}</span>
        <button
          type="button"
          className="btn btn-remove"
          onClick={() => onRemove(item.id)}
          aria-label="Quitar del carrito"
        >
          Quitar
        </button>
      </div>
    </div>
  );
}

export default CartItem;
