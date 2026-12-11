import { Fragment, useState } from "react";
import { toast } from "react-toastify";
import { API_URL } from "../config";

const Cart = ({ cartItems, setCartItems }) => {
  const [complete, setComplete] = useState(false);

  const increaseQty = (item) => {
    if (item.product.stock == item.qty) {
      return;
    }
    const updatedCartItems = cartItems.map((i) => {
      if (i.product._id == item.product._id) {
        i.qty++;
      }
      return i;
    });
    setCartItems(updatedCartItems);
  };

  const decreaseQty = (item) => {
    if (item.qty > 1) {
      const updatedCartItems = cartItems.map((i) => {
        if (i.product._id == item.product._id) {
          i.qty--;
        }
        return i;
      });
      setCartItems(updatedCartItems);
    }
  };

  const removeCartItem = (item) => {
    const updatedCartItems = cartItems.filter(
      (i) => i.product._id !== item.product._id,
    );
    setCartItems(updatedCartItems);
    toast.warn("Cart Item removed");
  };

  const total_amount = Number(
    cartItems.reduce((acc, item) => item.product.price * item.qty + acc, 0),
  ).toFixed(2);

  const createOrder = async () => {
    await fetch(`${API_URL}/order`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${localStorage.getItem("token")}` },
      body: JSON.stringify(cartItems),
    });
    setCartItems([]);
    setComplete(true);
    toast.success("Order Success!");
  };

  return cartItems.length > 0 ? (
    <>
      <div className="container container-fluid">
        <h2 className="mt-5">
          Your Cart: <b>{cartItems.length} items</b>
        </h2>

        <div className="row d-flex justify-content-between">
          <div className="col-12 col-lg-8">
            {cartItems.map((item) => (
              <Fragment key={item.product._id}>
                <hr />
                <div className="cart-item">
                  <div className="row">
                    <div className="col-4 col-lg-3">
                      <img
                        src={item.product.images[0].image}
                        alt="Laptop"
                        height="90"
                        width="115"
                      />
                    </div>

                    <div className="col-5 col-lg-3">{item.product.name}</div>

                    <div className="col-4 col-lg-2 mt-4 mt-lg-0">
                      <p id="card_item_price">${item.product.price}</p>
                    </div>

                    <div className="col-4 col-lg-3 mt-4 mt-lg-0">
                      <div className="stockCounter d-inline">
                        <span
                          className="btn btn-danger minus"
                          onClick={() => decreaseQty(item)}
                        >
                          -
                        </span>
                        <input
                          type="number"
                          className="form-control count d-inline"
                          value={item.qty}
                          readOnly
                        />

                        <span
                          className="btn btn-primary plus"
                          onClick={() => increaseQty(item)}
                        >
                          +
                        </span>
                      </div>
                    </div>

                    <div className="col-4 col-lg-1 mt-4 mt-lg-0">
                      <i
                        id="delete_cart_item"
                        className="fa fa-trash btn btn-danger"
                        onClick={() => removeCartItem(item)}
                      ></i>
                    </div>
                  </div>
                </div>
              </Fragment>
            ))}
          </div>

          <div className="col-12 col-lg-3 my-4">
            <div id="order_summary">
              <h4>Order Summary</h4>
              <hr />
              <p>
                Subtotal:{" "}
                <span className="order-summary-values">
                  {cartItems.reduce((acc, item) => item.qty + acc, 0)} (Units)
                </span>
              </p>
              <p>
                Est. total:{" "}
                <span className="order-summary-values">${total_amount}</span>
              </p>

              <hr />
              <button
                id="checkout_btn"
                className="btn btn-primary btn-block"
                onClick={createOrder}
              >
                Place Order
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  ) : !complete ? (
    <h2 className="mt-5">Your Cart is empty!</h2>
  ) : (
    <Fragment>
      <h2 className="mt-5">Order Complete!</h2>
      <p>Your Order has been placed successfully</p>
    </Fragment>
  );
};

export default Cart;
