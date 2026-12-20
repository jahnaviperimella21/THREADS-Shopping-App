import { useState } from "react";
import { Copy, Tag } from "lucide-react";

const coupons = [
  {
    code: "THREADS10",
    title: "10% OFF",
    description: "Get 10% off on your order.",
    minimum: 999,
    discount: 10,
    type: "percentage",
    expiry: "31 Dec 2026",
  },
  {
    code: "FLAT200",
    title: "FLAT ₹200 OFF",
    description: "Save ₹200 on your shopping.",
    minimum: 1499,
    discount: 200,
    type: "flat",
    expiry: "31 Dec 2026",
  },
  {
    code: "STYLE15",
    title: "15% OFF",
    description: "Enjoy 15% off up to ₹300.",
    minimum: 1999,
    discount: 15,
    type: "percentage",
    cap: 300,
    expiry: "31 Dec 2026",
  },
  {
    code: "WELCOME100",
    title: "FLAT ₹100 OFF",
    description: "A little welcome gift for you.",
    minimum: 499,
    discount: 100,
    type: "flat",
    expiry: "31 Dec 2026",
  },
  {
    code: "FASHION20",
    title: "20% OFF",
    description: "Get 20% off up to ₹500.",
    minimum: 2999,
    discount: 20,
    type: "percentage",
    cap: 500,
    expiry: "31 Dec 2026",
  },
];

function Coupons({ subtotal, appliedCoupon, setAppliedCoupon, onBack }) {
  const [code, setCode] = useState("");
  const [message, setMessage] = useState("");

  const applyCoupon = (couponCode) => {
    const coupon = coupons.find(
      (item) => item.code === couponCode.toUpperCase().trim()
    );

    if (!coupon) {
      setMessage("Invalid coupon code.");
      return;
    }

    if (subtotal < coupon.minimum) {
      setMessage(`Add ₹${coupon.minimum - subtotal} more to use this coupon.`);
      return;
    }

    setAppliedCoupon(coupon);
    setMessage(`${coupon.code} applied successfully!`);
  };

  return (
    <main className="coupons-page">
      <button className="back-button" onClick={onBack}>← Back to Bag</button>

      <h1>Offers & Coupons</h1>
      <p>Find the perfect offer for your shopping.</p>

      <div className="coupon-input">
        <input
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Enter coupon code"
        />
        <button onClick={() => applyCoupon(code)}>Apply</button>
      </div>

      {message && <p className="coupon-message">{message}</p>}

      {coupons.map((coupon) => {
        const available = subtotal >= coupon.minimum;

        return (
          <div className="coupon-card" key={coupon.code}>
            <div className="coupon-icon"><Tag /></div>

            <div className="coupon-details">
              <h3>{coupon.title}</h3>
              <strong>{coupon.code}</strong>
              <p>{coupon.description}</p>
              <small>Minimum order: ₹{coupon.minimum}</small>
              <small>Expires: {coupon.expiry}</small>
              {!available && (
                <small className="unavailable">
                  Add ₹{coupon.minimum - subtotal} more to unlock.
                </small>
              )}
            </div>

            <button
              disabled={!available}
              onClick={() => applyCoupon(coupon.code)}
            >
              {appliedCoupon?.code === coupon.code ? "Applied" : "Apply"}
            </button>
          </div>
        );
      })}
    </main>
  );
}

export default Coupons;