/**
 * Tarjeta de producto con renderizado condicional de botones.
 * - Si NO está en carrito => botón "Agregar al carrito"
 * - Si SÍ está => botón deshabilitado "En el carrito" + botón "Quitar"
 */
function ProductCard({ product, inCart, onAdd, onRemove }) {
  const formatter = new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: 'CLP',
  });

  return (
    <article className="product-card">
      <div className="product-card-body">
        <h3>{product.name}</h3>
        <span className="product-category">{product.category}</span>
        <p className="product-description">{product.description}</p>
        <span className="product-price">{formatter.format(product.price)}</span>
      </div>
      <div className="product-card-actions">
        {!inCart ? (
          <button
            type="button"
            className="btn btn-add"
            onClick={() => onAdd(product)}
          >
            Agregar al carrito
          </button>
        ) : (
          <>
            <button type="button" className="btn btn-disabled" disabled>
              En el carrito
            </button>
            <button
              type="button"
              className="btn btn-remove-small"
              onClick={() => onRemove(product.id)}
            >
              Quitar
            </button>
          </>
        )}
      </div>
    </article>
  );
}

export default ProductCard;
