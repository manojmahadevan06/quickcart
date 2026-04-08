import { Link } from 'react-router-dom';
import '../styles/Header.css';

function Header({ searchTerm, onSearchChange }) {
  const { getTotalItems } = useCart();

  return (
    <header>
      <Link to="/">QuickCart</Link>

      <nav>
        <Link to="/">Home</Link>
        <Link to="/category/Electronics">Electronics</Link>
        <Link to="/category/Home">Home</Link>
        <Link to="/cart">Cart ({getTotalItems()})</Link>
      </nav>

      <input
        placeholder="Search..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
      />
    </header>
  );
}

export default Header;