import { Link, useNavigate } from "react-router-dom";
import AddToCard from "./AddtoCard";

export default function Header() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isAuth");
    if(window.confirm("Are you sure you want to logout?")) {
      navigate("/login");
    }
  };

  return (
    <header className="header">
      <div className="logo">
        MyShop
        <nav className="nav">
          <Link to="/home">Home</Link>
          <Link to="/list">Products</Link>
          <Link to="/students">Students</Link>
          <Link to="/profile">Profile</Link>
          <Link to="/collapsed-demo-1">Collapsed Demo 1</Link>
          <Link to="/pagination-demo-2">Pagination Demo 2</Link>
          <Link to="/digital-clock">Digital Clock</Link>
          <button onClick={handleLogout}>Logout</button>
        </nav>
      </div>

      <AddToCard />
    </header>
  );
}
