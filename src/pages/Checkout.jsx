import { useState } from "react";
import { MapPin, CreditCard, Smartphone } from "lucide-react";

function Checkout({ total, onSuccess, onBack }) {
  const [payment, setPayment] = useState("UPI");
  const [upiId, setUpiId] = useState("");
  const [upiApp, setUpiApp] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [cardName, setCardName] = useState("");
  const [bank, setBank] = useState("");
  const [loading, setLoading] = useState(false);

  const validUpi = /^[\w.-]+@[\w.-]+$/.test(upiId);
  const cardDigits = cardNumber.replace(/\s/g, "");

const cardNetwork = cardDigits.startsWith("4")
  ? "Visa"
  : cardDigits.startsWith("5")
  ? "Mastercard"
  : cardDigits.startsWith("6")
  ? "RuPay"
  : "";
  const validCard = cardNumber.replace(/\s/g, "").length === 16 &&
    /^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry) &&
    /^\d{3,4}$/.test(cvv) &&
    cardName.trim().length > 0;

  const codEligible = total < 5000;

const validPayment =
  payment === "UPI" ? (validUpi && upiApp !== "") :
  payment === "Card" ? validCard :
  payment === "Net Banking" ? bank !== "" :
  payment === "COD" ? codEligible : true;

  const placeOrder = () => {
    if (!validPayment || loading) return;

    setLoading(true);

    setTimeout(() => {
      onSuccess(payment);
    }, 1500);
  };

  return (
    <main className="checkout-page">
      <button className="back-button" onClick={onBack}>
        ← Back to Bag
      </button>

      <h1>Checkout</h1>

      <div className="checkout-layout">
        <section className="checkout-details">
          <div className="checkout-box">
            <h2><MapPin /> Delivery Address</h2>
            <h3>Home Address</h3>
            <p>Jahnavi Perimella</p>
            <p>123, Main Road, Nellore, Andhra Pradesh</p>
            <p>India - 524001</p>
            <button className="change-address">Change Address</button>
          </div>

          <div className="checkout-box">
            <h2><CreditCard /> Payment Method</h2>

            <div className="payment-options">
               {["UPI", "Card", "Net Banking", "COD"].map((method) => (
  <button
    key={method}
    disabled={method === "COD" && !codEligible}
    className={payment === method ? "payment-active" : ""}
    onClick={() => setPayment(method)}
  >
    {method}
  </button>
))}
            </div>

            {payment === "UPI" && (
              <div className="payment-form">
                <Smartphone />
                <h3>Pay using UPI</h3>
                <div className="upi-apps">
  {["Google Pay", "PhonePe", "Paytm"].map((app) => (
    <button
      type="button"
      key={app}
      className={upiApp === app ? "payment-active" : ""}
      onClick={() => setUpiApp(app)}
    >
      {app}
    </button>
  ))}
</div>
                <input
                  placeholder="Enter UPI ID (example@upi)"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                />
                {upiId && !validUpi && (
                  <small className="error-text">Enter a valid UPI ID.</small>
                )}
              </div>
            )}

            {payment === "Card" && (
              <div className="payment-form">
                <input
                  placeholder="Cardholder Name"
                  value={cardName}
                  onChange={(e) => setCardName(e.target.value)}
                />
                <input
                  placeholder="16-digit Card Number"
                  maxLength="19"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(
                    e.target.value.replace(/\D/g, "").slice(0, 16)
                      .replace(/(.{4})/g, "$1 ").trim()
                  )}
                />
                {cardNetwork && (
  <small className="card-network">
    Card Type: {cardNetwork}
  </small>
)}
                <input
  placeholder="MM/YY"
  maxLength="5"
  value={expiry}
  onChange={(e) => {
    let value = e.target.value.replace(/\D/g, "").slice(0, 4);
    if (value.length > 2) {
      value = value.slice(0, 2) + "/" + value.slice(2);
    }
    setExpiry(value);
  }}
/>
                <input
                  placeholder="CVV"
                  maxLength="4"
                  type="password"
                  value={cvv}
                  onChange={(e) => setCvv(e.target.value)}
                />
                <small>Demo only. Do not enter real card details.</small>
              </div>
            )}

            {payment === "Net Banking" && (
              <div className="payment-form">
                <h3>Select your bank</h3>
                <div className="bank-quick-picks">
  {["SBI", "HDFC", "ICICI", "Axis"].map((item) => (
    <button
      type="button"
      key={item}
      className={
  bank === (
    item === "SBI" ? "State Bank of India" :
    item === "HDFC" ? "HDFC Bank" :
    item === "ICICI" ? "ICICI Bank" :
    "Axis Bank"
  ) ? "payment-active" : ""
}
     onClick={() => setBank(
  item === "SBI" ? "State Bank of India" :
  item === "HDFC" ? "HDFC Bank" :
  item === "ICICI" ? "ICICI Bank" :
  "Axis Bank"
)}
    >
      {item}
    </button>
  ))}
</div>
                <select
  value={bank}
  onChange={(e) => setBank(e.target.value)}
>
                  <option value="">Choose Bank</option>
                  <option>State Bank of India</option>
                  <option>HDFC Bank</option>
                  <option>ICICI Bank</option>
                  <option>Axis Bank</option>
                  <option>Kotak Mahindra Bank</option>
                  <option>Punjab National Bank</option>
                  <option>Bank of Baroda</option>
                  <option>Canara Bank</option>
                  <option>Union Bank of India</option>
                  <option>Indian Bank</option>
                  <option>IndusInd Bank</option>
                  <option>Yes Bank</option>
                  <option>Federal Bank</option>
                  <option>IDFC First Bank</option>
                </select>
              </div>
            )}

            {payment === "COD" && (
              <p className="cod-message">
                Cash on Delivery is available for eligible orders below ₹5,000.
              </p>
            )}
          </div>
        </section>

        <aside className="checkout-summary">
          <h2>Order Summary</h2>
          <h3>Total Payable: ₹{total.toLocaleString("en-IN")}</h3>

          <button
            className="checkout-button"
            disabled={!validPayment || loading}
            onClick={placeOrder}
          >
            {loading ? "Processing..." : `Pay ₹${total.toLocaleString("en-IN")}`}
          </button>

          <small>This is a simulated payment. No real payment will be made.</small>
        </aside>
      </div>
    </main>
  );
}

export default Checkout;