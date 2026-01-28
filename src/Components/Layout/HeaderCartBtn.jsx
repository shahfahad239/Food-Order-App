import { FaShoppingCart } from "react-icons/fa";
import CartContext from "../Store/Cart-Items";
import {  useContext, useEffect, useState } from "react";

import classes from "./HeaderCartBtn.module.css";
function HeaderCartBtn(props) {
    const [btnIsHighlighted, setBtnIsHighlighted] = useState(false);
    const cartCtx = useContext(CartContext);
    const numberOfCartItems = cartCtx.items.reduce((curNumber, item) => {
        return curNumber + item.amount;
    }, 0);
    const {items} = cartCtx;
    const btnClasses = `${classes.button} ${btnIsHighlighted ? classes.bump : ''}`;
    useEffect(() => {
    if (items.length === 0) {
        return;
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setBtnIsHighlighted(true);
    
    const timer = setTimeout(() => {
        setBtnIsHighlighted(false);
    }, 300);  
    
    return () => {
        clearTimeout(timer);
    };
}, [items]);

    return (
        <button className={btnClasses} onClick={props.onClick}>
        <span className={classes.icon}> <FaShoppingCart /></span>
        <span>Your Cart</span>
        <span className={classes.badge}>{numberOfCartItems}</span>
    </button>
    );
}

export default HeaderCartBtn;