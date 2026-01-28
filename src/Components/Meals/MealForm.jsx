import classes from './MealForm.module.css'
import Input from '../UI/Input'
import { useRef, useState } from 'react';

function MealForm(props) {
    const [isInvalid, setIsInvalid] = useState(true);
    const amountInputRef = useRef();
    const submitHandler = (event) => {
        event.preventDefault();

        const enteredAmount = amountInputRef.current.value;
        const enteredAmountNumber = +enteredAmount;

        if (enteredAmount.trim().length === 0 || 
            enteredAmountNumber < 1 || 
            enteredAmountNumber > 10) {
            setIsInvalid(false);
            return;
        }
        props.onAddToCart(enteredAmountNumber);
    }
    return (
        <form className={classes.form} onSubmit={submitHandler}>
            <Input label="Amount" input={{
                ref: amountInputRef,
                id: 'amount',
                type: 'number',
                min: '1',
                max: '10',
                step: '1',
                defaultValue: '1'
            }} />
            <button>+ ADD</button>
            {!isInvalid && <p>Please enter a valid amount (1-10).</p>}
        </form>
    )
}

export default MealForm