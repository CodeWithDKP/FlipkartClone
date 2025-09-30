import { useCart } from "../context/CartContext";

function Cart() {
  const { cart, removeFromCart, increaseQty, decreaseQty } = useCart();
  console.log(cart);
  

  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discount = Math.floor(totalPrice * 0.2); // dummy 20% discount
  const finalPrice = totalPrice - discount + 72;

  return (
    <section className="cart-details mt-4">
      <div className="container cart-page row">
        {/* Left Side: Cart Items */}
        <div className="col-md-8 cart-left">
          {cart.length === 0 ? (
            <h4>Your cart is empty</h4>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.name} />
                <div className="cart-item-details">
                  <h5>{item.name}</h5>
                  <p>₹{item.price} × {item.qty}</p>

                  {/* Quantity Controls */}
                  <div className="qty-controls">
                    <button onClick={() => decreaseQty(item.id)}>-</button>
                    <span>{item.qty}</span>
                    <button onClick={() => increaseQty(item.id)}>+</button>
                  </div>

                  <button className="btn btn-link">Save for Later</button>
                  <button
                    className="btn btn-link text-danger"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))
          )}

          {cart.length > 0 && (
            <div className="place-order-wrapper">
              <button className="btn-place-order">PLACE ORDER</button>
            </div>
          )}
        </div>

        {/* Right Side: Price Details */}
        <div className="col-md-4">
          <div className="price-details">
            <h5>PRICE DETAILS</h5>
            <p>
              <span>Price ({cart.length} items)</span>
              <span>₹{totalPrice}</span>
            </p>
            <p>
              <span>Discount</span>
              <span>-₹{discount}</span>
            </p>
            <p>
              <span>Platform Fee</span>
              <span>₹7</span>
            </p>
            <p>
              <span>Handling Fee</span>
              <span>₹65</span>
            </p>
            <hr />
            <h5>
              <span>Total Amount</span>
              <span>₹{finalPrice}</span>
            </h5>
            <p className="text-success">
              You will save ₹{discount} on this order
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Cart;
