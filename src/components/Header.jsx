import { useState } from "react";
import Cart from "./features/Cart";

function Header({ cart = [], setCart }) {
  const [showCartDetails, setShowCartDetails] = useState(false);

  const toggleCartDetails = () => {
    setShowCartDetails(!showCartDetails);
  };

  return (
    <header className="container main-header">
      <nav className="main-nav flexbox">
        <a href="/" className="link logo-link">
          <img
            className="logo"
            src="/assets/images/Bejamas_.svg"
            alt="BAJAMAS logo"
            role="img"
            width="124"
            height="19.67"
          />
        </a>
        <a
          href="#"
          className="link shopping-cart icon-btn"
          onClick={toggleCartDetails}
        >
          <img
            className="icon"
            src="/assets/images/icons/shopping-cart.svg"
            alt="shopping cart icon"
            role="img"
            width="32"
            height="32"
          />
          <span
            className="count"
            style={{ display: cart.length > 0 ? "flex" : "none" }}
          >
            {cart.length > 0 && cart.length}
          </span>
        </a>
      </nav>
      <Cart
        cart={cart}
        setCart={setCart}
        showCartDetails={showCartDetails}
        setShowCartDetails={setShowCartDetails}
      />
    </header>
  );
}

export default Header;
