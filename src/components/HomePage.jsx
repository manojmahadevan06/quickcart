import ProductList from './ProductList';
import { useCart } from '../context/CartContext';

function HomePage({ products, searchTerm }) {
  const { addToCart } = useCart();

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <ProductList products={filtered} onAddToCart={addToCart} />
      {filtered.length === 0 && <p>No products found</p>}
    </>
  );
}

export default HomePage;