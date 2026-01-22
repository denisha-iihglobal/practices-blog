import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

export default function AddToCard() {
  const cartItem = useSelector((state) => state.cart.items);
  const navigate = useNavigate();
  return (
    <>
      <div>
        <nav className="nav">
          <a href="/signup">Sign In</a>
        </nav>
      </div>

      {/* <div className="cart" onClick={() => navigate("/cart")}>
      🛒
      <span className="cart-count">{cartItem.length}</span>
    </div> */}
    </>
  );
}
