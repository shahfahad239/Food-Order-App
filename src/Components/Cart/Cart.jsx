import classes from "./Cart.module.css";
import Modal from "../UI/Modal";
import { useContext } from "react";
import CartContext from "../Store/Cart-Items";
import CartItem from "./CartItem";  

function Cart(props) {
  const cartCtx = useContext(CartContext);
  const totalAmount = `RS:${cartCtx.totalAmount.toFixed(2)}`;
  const hasItems = cartCtx.items.length > 0;
  const addItemToCartHandler = (item) => {
    cartCtx.addItem({...item, amount: 1});
};

const removeItemFromCartHandler = (id) => {
    cartCtx.removeItem(id);
};

  const cartItems = (
    <ul className={classes["cart-items"]}>
      {cartCtx.items.map((items) => (
        <CartItem
          key={items.id}
          name={items.name}
          amount={items.amount}
          price={items.price}
          onRemove={removeItemFromCartHandler.bind(null, items.id)}
          onAdd={addItemToCartHandler.bind(null, items)}
        />
      ))}
    </ul>
  );
  return (
    <Modal onClose={props.onClose}>
      {cartItems}
      <div className={classes.total}>
        <span>Total Amount</span>
        <span>{totalAmount}</span>
      </div>
      <div className={classes.actions}>
        <button className={classes["button--alt"]} onClick={props.onClose}>
          Close
        </button>
        {hasItems && <button className={classes.button}>Order</button>}
      </div>
    </Modal>
  );
}

export default Cart;
