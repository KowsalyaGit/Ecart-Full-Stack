import { useEffect, useState } from "react";
import { API_URL } from "../config";

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await fetch(`${API_URL}/orders`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });

        const data = await response.json();

        if (response.ok && data.success) {
          console.log("Fetched orders:", data.orders);
          setOrders(data.orders);
        }
      } catch (error) {
        console.error("Error fetching orders:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  if (loading) {
    return <h2>Loading Orders...</h2>;
  }

  return (
    <div>
      <h2>My Orders</h2>
      {orders.length === 0 ? (
        <p>You have no orders.</p>
      ) : (
        <ul>
          <div className="container mt-5">
            {orders.length === 0 ? (
              <p>You have no orders.</p>
            ) : (
              orders.map((order) => (
                <div className="card mb-3" key={order._id}>
                  <div className="card-header d-flex justify-content-between">
                    <span>
                      <strong>Order ID:</strong> {order._id}
                    </span>
                    <span className="badge bg-warning text-dark mt-2">
                      {order.status}
                    </span>
                  </div>

                  <div className="card-body">
                    {order.cartItems.map((item, index) => (
                      <div
                        className="row align-items-center py-2"
                        key={index}
                      >
                        <div className="col-md-3 text-center">
                          <img
                            src={item.product.images[0].image}
                            alt={item.product.name}
                            style={{
                              width: "150px",
                              height: "120px",
                              objectFit: "contain",
                            }}
                          />
                        </div>

                        <div className="col-md-5 text-center">
                          <h5>{item.product.name}</h5>
                          <p>Quantity: {item.qty}</p>
                        </div>

                        <div className="col-md-4 text-center">
                          <strong>${item.product.price * item.qty}</strong>
                        </div>
                      </div>
                    ))}

                    <hr />

                    <div className="row align-items-center py-2">
                      <div className="col-6 text-start">
                        <span>
                          Order Date:{" "}
                          {new Date(order.createdAt).toLocaleDateString()}
                        </span>
                      </div>

                      <div className="col-6 text-end">
                        <strong>Total: ${order.amount}</strong>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </ul>
      )}
    </div>
  );
};

export default MyOrders;
