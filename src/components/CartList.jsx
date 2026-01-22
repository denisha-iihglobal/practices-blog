import { useDispatch, useSelector } from "react-redux";
import { removeItem } from "../redux/slice";

function CartList() {
  const CartListData = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  return (
    <div>
      {CartListData.map((item) => (
        <div key={item.id}>
          <img src={item.thumbnail} />
          <h4>{item.title}</h4>
          <button
            className="btn-remove"
            onClick={() => dispatch(removeItem(item))}
          >
            Remove to Cart
          </button>
        </div>
      ))}
          <div>
            Total : {CartListData.reduce((sum, item) => sum+item.price,0)}
          </div>
    </div>
  );
}

export default CartList;
