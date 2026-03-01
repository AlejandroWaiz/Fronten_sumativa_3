/**
 * Lista de productos del catálogo.
 * Recibe productos, items del carrito y funciones add/remove.
 */
import ProductCard from './ProductCard';

function ProductList({ products, cartItems, onAddToCart, onRemoveFromCart }) {
  const isInCart = (productId) =>
    cartItems.some((item) => item.id === productId);

  return (
    <div className="product-list">
      <h2>Catálogo</h2>
      <div className="product-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            inCart={isInCart(product.id)}
            onAdd={onAddToCart}
            onRemove={onRemoveFromCart}
          />
        ))}
      </div>
    </div>
  );
}

export default ProductList;
