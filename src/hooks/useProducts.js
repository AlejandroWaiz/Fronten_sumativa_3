/**
 * Hook personalizado para simular carga dinámica de productos desde una fuente externa.
 * Usa useEffect + setTimeout para simular un fetch con delay de 800ms.
 * Maneja estados: loading, error, products.
 */
import { useState, useEffect } from 'react';

export function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);
        setError(null);

        // Simula fetch con setTimeout (800ms) como requisito del ramo
        await new Promise((resolve) => setTimeout(resolve, 800));

        // Import dinámico del JSON local (Vite lo resuelve en build)
        const { default: data } = await import('../data/products.json');
        setProducts(data);
      } catch (err) {
        setError(err.message || 'No se pudieron cargar los productos');
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  return { products, loading, error };
}
