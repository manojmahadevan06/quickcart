import '../styles/ProductList.css';

function ProductList({ products, onAddToCart }) {
  return (
    <div className="product-grid">
      {products.map(p => (
        <ProductCard key={p.id} product={p} onAddToCart={onAddToCart} />
      ))}
    </div>
  );
}

export default ProductList;