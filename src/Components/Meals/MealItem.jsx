import classes from "./MealItem.module.css";
import MealForm from "./MealForm";
import { useContext } from "react";
import CartContext from "../Store/Cart-Items";

function MealItem(props) {
    const cartCtx = useContext(CartContext);
    const price = `RS:${props.price}`;

    const addToCartHandler = (amount) => {
        cartCtx.addItem({
            id: props.id,
            name: props.name,
            amount: amount,
            price: props.price
        });
    }
    return (
        <li className={classes.meal}>
            <div><h3>{props.name}</h3></div>
            <div className={classes.description}>{props.description}</div>
            <div className={classes.price}>{price}</div>
            <div><MealForm onAddToCart={addToCartHandler} /></div>
        </li>
    )
}

export default MealItem;