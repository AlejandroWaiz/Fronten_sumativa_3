/**
 * Componente para mostrar estado vacío del carrito.
 * Renderizado condicional cuando no hay items.
 */
function EmptyState({ message = 'Tu carrito está vacío' }) {
  return (
    <div className="empty-state">
      <p>{message}</p>
    </div>
  );
}

export default EmptyState;
