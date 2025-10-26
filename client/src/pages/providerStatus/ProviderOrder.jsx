import { useState } from "react";
import "./providerOrder.css";

const ProviderOrder = () => {
  const [orderId, setOrderId] = useState("");
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchOrder = async () => {
    if (!orderId) {
      setError("Please enter an order ID.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`http://localhost:5006/api/orders/${orderId}`);
      const data = await response.json();

      if (data.success) {
        setOrder(data.data);
      } else {
        setError("Order not found.");
      }
    } catch (err) {
      setError("Failed to fetch order.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="order-container">
      <h2>Track Your Order</h2>
      
      {/* Order Input */}
      <div className="input-container">
        <input
          type="text"
          placeholder="Enter Service ID"
          value={orderId}
          onChange={(e) => setOrderId(e.target.value)}
        />
        <button onClick={fetchOrder}>View Order</button>
      </div>

      {loading && <p>Loading data...</p>}
      {error && <p className="error">{error}</p>}

      {/* Order Details */}
      {order && (
        <div className="order-details">
          <h3>Order Details</h3>
          <p><strong>ID:</strong> {order.id}</p>
          <p><strong>Name:</strong> {order.name}</p>
          <p><strong>Contact:</strong> {order.contact}</p>
          <p><strong>Service Name:</strong> {order.serviceName}</p>
          <p><strong>Service Provider:</strong> {order.serviceProvider}</p>
          <p><strong>Location:</strong> {order.location}</p>
          <p><strong>Price:</strong> KES {order.price}</p>
          <p><strong>Ordered On:</strong> {new Date(order.createdAt).toLocaleString()}</p>
        </div>
      )}
    </div>
  );
};

export default ProviderOrder;
