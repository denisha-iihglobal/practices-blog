import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="header">
      <div className="logo">MyShop</div>
      <nav className="nav">
        <nav>
          <Link to="/login">Login</Link>
          <Link to="/signup">Register</Link>
        </nav>
      </nav>
    </header>
  );
}
