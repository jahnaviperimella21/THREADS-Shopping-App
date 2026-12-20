
import { Trash2, Plus, Minus, ArrowLeft } from "lucide-react";

function Bag({
  bag,
  setBag,
  appliedCoupon,
  setAppliedCoupon,
  onContinueShopping,
  onCouponClick,
  onCheckout,
}) {
  const updateQuantity = (id, size, change) => {
    setBag((previousBag) =>
      previousBag
        .map((item) =>
          item.id === id && item.size === size
            ? { ...item, quantity: item.quantity + change }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const subtotal = bag.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const mrpTotal = bag.reduce(
    (total, item) => total + item.mrp * item.quantity,
    0
  );

  const delivery = subtotal > 0 && subtotal < 999 ? 49 : 0;

  const couponDiscount = appliedCoupon
    ? appliedCoupon.type === "flat"
      ? Math.min(appliedCoupon.discount, subtotal)
      : Math.min(
          (subtotal * appliedCoupon.discount) / 100,
          appliedCoupon.cap || Infinity,
          subtotal
        )
    : 0;

  const total = Math.max(
    0,
    subtotal - couponDiscount + delivery
  );

  const removeItem = (id, size) => {
    setBag((previousBag) =>
      previousBag.filter(
        (item) => !(item.id === id && item.size === size)
      )
    );
  };

  return (
    <main className="bag-page">
      <button className="back-button" onClick={onContinueShopping}>
        <ArrowLeft size={17} /> Continue Shopping
      </button>

      <h1>Shopping Bag</h1>

      {bag.length === 0 ? (
        <div className="empty-bag">
          <h2>Your bag is empty</h2>
          <p>Looks like you haven't added anything yet.</p>
          <button
            onClick={() => {
              setAppliedCoupon(null);
              onContinueShopping();
            }}
          >
            Explore Collection
          </button>
        </div>
      ) : (
        <div className="bag-layout">
          <section className="bag-items">
            {bag.map((item) => (
              <div
                className="bag-item"
                key={`${item.id}-${item.size}`}
              >
                <img src={item.image} alt={item.name} />

                <div className="bag-item-info">
                  <p className="brand">{item.brand}</p>
                  <h3>{item.name}</h3>
                  <p>Size: {item.size}</p>

                  <strong>
                    ₹{item.price.toLocaleString("en-IN")}
                  </strong>

                  <div className="quantity-control">
                    <button
                      onClick={() =>
                        updateQuantity(item.id, item.size, -1)
                      }
                      aria-label="Decrease quantity"
                    >
                      <Minus size={15} />
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() =>
                        updateQuantity(item.id, item.size, 1)
                      }
                      aria-label="Increase quantity"
                    >
                      <Plus size={15} />
                    </button>
                  </div>
                </div>

                <button
                  className="remove-button"
                  onClick={() => removeItem(item.id, item.size)}
                  aria-label={`Remove ${item.name}`}
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))}
          </section>

          <aside className="price-summary">
            <h2>Price Details</h2>

            <p>
              MRP Total
              <span>
                ₹{mrpTotal.toLocaleString("en-IN")}
              </span>
            </p>

            <p>
              Product Discount
              <span>
                -₹{(mrpTotal - subtotal).toLocaleString("en-IN")}
              </span>
            </p>

            <p>
              Delivery Fee
              <span>
                {delivery === 0 ? "FREE" : `₹${delivery}`}
              </span>
            </p>

            <p>
              Coupon Discount
              <span>
                -₹{couponDiscount.toLocaleString("en-IN", {
                  maximumFractionDigits: 2,
                })}
              </span>
            </p>

            {appliedCoupon ? (
              <p>
                {appliedCoupon.code} applied
                <button onClick={() => setAppliedCoupon(null)}>
                  Remove
                </button>
              </p>
            ) : (
              <button
                className="coupon-link"
                onClick={onCouponClick}
              >
                Apply Coupon
              </button>
            )}

            {subtotal < 999 && subtotal > 0 && (
              <p className="delivery-message">
                Add ₹{(999 - subtotal).toLocaleString("en-IN")} more
                for free delivery.
              </p>
            )}

            <hr />

            <h3>
              Total Amount
              <span>
                ₹{total.toLocaleString("en-IN", {
                  maximumFractionDigits: 2,
                })}
              </span>
            </h3>

            <button
              className="checkout-button"
              onClick={onCheckout}
            >
              Continue to Checkout
            </button>
          </aside>
        </div>
      )}
    </main>
  );
}

export default Bag;
