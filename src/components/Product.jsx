import { useDispatch, useSelector } from "react-redux";
import Header from "./Header";
import { addItem, clearAll, removeItem } from "../redux/slice";
import { useEffect } from "react";
import { fetchProducts } from "../redux/productSlice";

export default function ProductCard() {
  const dispatch = useDispatch();
  const product = useSelector((state) => state.products.items);

  useEffect(() => {
    dispatch(fetchProducts());
  }, []);

  const cartItem = useSelector((state) => state.cart.items);

  return (
    <>
      <div className="grid">
        {product.map((item) => (
          <div className="card" key={item.id}>
            <img src={item.thumbnail} alt={item.title} />
            <div className="content">
              <div className="title">{item.title}</div>
              <div className="brand">{item.brand}</div>
              <div className="price">{item.price}</div>
              <div className="rating">{item.rating}</div>
              {cartItem.find((cart) => cart.id === item.id) ? (
                <button className="btn-remove" onClick={() => dispatch(removeItem(item))}>
                  Remove to Cart
                </button>
              ) : (
                <button className="btn" onClick={() => dispatch(addItem(item))}>
                  Add To Cart
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
