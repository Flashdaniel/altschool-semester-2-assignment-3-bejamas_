function Cart({ cart = [], setCart, showCartDetails, setShowCartDetails }) {
  return (
    showCartDetails &&
    cart.length > 0 && (
      <div
        className="cart-container"
        style={{ display: showCartDetails && "block" }}
      >
        <button
          className="btn icon-btn cancel-btn font-size-18"
          onClick={() => setShowCartDetails(false)}
        >
          X
        </button>
        <ul className="cart-list" role="list">
          {cart.map((cartItem) => {
            return (
              <li key={cartItem.id} className="cart-item cart-item flexbox">
                <div>
                  <p className="cart-item_name">{cartItem.name}</p>
                  <p className="cart-item_price">${cartItem.price}</p>
                </div>
                <div>
                  <img
                    className="cart-item_img"
                    src={cartItem.image}
                    alt="Samurai King Resting"
                  />
                </div>
              </li>
            );
          })}
        </ul>
        <button
          className="btn card-btn clear-btn font-size-23"
          onClick={() => {
            setCart([]);
            setShowCartDetails(false);
          }}
        >
          CLEAR
        </button>
      </div>
    )
  );
}

export default Cart;
