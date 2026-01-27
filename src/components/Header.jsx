import AddToCard from "./AddtoCard";

export default function Header() {
  return (
    <header className="header">
      <div className="logo">
        MyShop
        <nav className="nav">
          <a href="/home">Home</a>
          <a href="/list">Products</a>
          <a href="#">About</a>
          <a href="/students">Student List</a>
        </nav>
      </div>

      <AddToCard />
    </header>
  );
}
