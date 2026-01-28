import Header from "./Components/Layout/Header"
import Meals from"./Components/Meals/meals"
import Cart from "./Components/Cart/Cart"
import { useState } from "react"
import CartProvider from "./Components/Store/CartProvider"

function App() {
  const [cartIsOpen, setCartIsOpen] = useState(false);

  const openCartHandler = () => {
    setCartIsOpen(true);
  };

  const closeCartHandler = () => {
    setCartIsOpen(false);
  };

  return (
    <CartProvider>
      {cartIsOpen && <Cart onClose={closeCartHandler} />}
      <Header onShowCart={openCartHandler} />
      <main>
        <Meals />
      </main>
    </CartProvider>
  )
}

export default App
