import AddToCard from "./AddtoCard";

export default function Header() {
  return (
    <header className="header">
      <div className="logo">MyShop</div>

      <nav className="nav">
        <a href="/home">Home</a>
        <a href="/list">Products</a>
        <a href="#">About</a>
        <a href="#">Contact</a>
      </nav>

     <AddToCard />
    </header>
  );
}
