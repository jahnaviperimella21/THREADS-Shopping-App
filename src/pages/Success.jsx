
import {
  CheckCircle,
  Package,
  ShoppingBag,
  CreditCard,
  CalendarDays,
} from "lucide-react";

function Success({ order, onContinueShopping }) {
  const formatPrice = (amount) =>
    `₹${Number(amount || 0).toLocaleString("en-IN", {
      maximumFractionDigits: 2,
    })}`;

  if (!order) {
    return (
      <main className="success-page">
        <div className="success-card">
          <h2>Order details are unavailable.</h2>
          <button onClick={onContinueShopping}>
            Continue Shopping
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="success-page">
      <div className="success-card">
        <CheckCircle
          size={75}
          color="green"
          className="success-icon"
        />

        <h1>Order Placed Successfully!</h1>

        <p>Thank you for shopping with THREADS.</p>

        <div className="order-info">
          <Package size={25} />

          <div>
            <strong>Order Confirmed</strong>
            <p>Order ID: {order.id}</p>
          </div>
        </div>

        <div className="success-details">
          <div>
            <CreditCard size={20} />
            <span>Payment Method</span>
            <strong>{order.payment}</strong>
          </div>

          <div>
            <CalendarDays size={20} />
            <span>Order Date</span>
            <strong>{order.dateTime || order.date}</strong>
          </div>

          <div>
            <Package size={20} />
            <span>Estimated Delivery</span>
            <strong>{order.estimatedDelivery}</strong>
          </div>
        </div>

        <div className="success-items">
          <h3>Order Summary</h3>

          {order.items.map((item, index) => (
            <div className="success-item" key={`${item.id}-${item.size}-${index}`}>
              <div>
                <strong>{item.name || item.title}</strong>
                <p>
                  Size: {item.size || "N/A"} | Quantity: {item.quantity}
                </p>
              </div>

              <strong>
                {formatPrice(item.price * item.quantity)}
              </strong>
            </div>
          ))}

          <div className="success-total">
            <span>Amount Paid</span>
            <strong>{formatPrice(order.total)}</strong>
          </div>
        </div>

        <p className="success-message">
          Your order has been received. Happy shopping!
        </p>

        <button onClick={onContinueShopping}>
          <ShoppingBag size={18} />
          Continue Shopping
        </button>
      </div>
    </main>
  );
}

export default Success;
