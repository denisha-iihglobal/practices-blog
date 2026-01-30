import { Link } from "react-router-dom";
import AddToCard from "./AddtoCard";

export default function Header() {
  return (
    <header className="header">
      <div className="logo">
        MyShop
        <nav className="nav">
          <Link to="/home">Home</Link>
          <Link to="/list">Products</Link>
          <Link to="/profile">Profile</Link>
          <Link to="/students">Student List</Link>
        </nav>
      </div>

      <AddToCard />
    </header>
  );
}
