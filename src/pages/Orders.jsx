
function Orders({ orders, onContinueShopping }) {
  const formatPrice = (amount) =>
    `₹${Number(amount || 0).toLocaleString("en-IN", {
      maximumFractionDigits: 2,
    })}`;

  return (
    <main className="orders-page">
      <h1>My Orders</h1>
      <p className="orders-subtitle">
        View your shopping history.
      </p>

      {orders.length === 0 ? (
        <div className="empty-orders">
          <h2>No orders yet!</h2>
          <p>Your placed orders will appear here.</p>
          <button onClick={onContinueShopping}>
            Start Shopping
          </button>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <div className="order-card" key={order.id}>
              <div className="order-header">
                <h3>Order ID: {order.id}</h3>
                <span>{order.status}</span>
              </div>

              <p>
                Order Date: {order.dateTime || order.date}
              </p>

              <p>Payment Method: {order.payment}</p>

              <p>
                Estimated Delivery:{" "}
                {order.estimatedDelivery || "Not available"}
              </p>

              <h4>Products</h4>

              {order.items.map((item, index) => (
                <div
                  className="order-product"
                  key={`${item.id}-${item.size}-${index}`}
                >
                  <p>
                    {item.name || item.title} × {item.quantity}
                  </p>
                  <small>
                    Size: {item.size || "N/A"}
                  </small>
                </div>
              ))}

              <div className="order-total">
                <strong>Total Amount:</strong>
                <strong>{formatPrice(order.total)}</strong>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}

export default Orders;
