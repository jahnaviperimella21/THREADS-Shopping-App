
import { useEffect, useState } from "react";
import Header from "./components/Header";
import Listing from "./pages/Listing";
import "./App.css";
import Bag from "./pages/Bag";
import Coupons from "./pages/Coupons";
import Checkout from "./pages/Checkout";
import Success from "./pages/Success";
import Orders from "./pages/Orders";

function App() {
  const [bag, setBag] = useState(() => {
    return JSON.parse(localStorage.getItem("threads-bag")) || [];
  });

  const [page, setPage] = useState("listing");
  const [appliedCoupon, setAppliedCoupon] = useState(null);

  const [orders, setOrders] = useState(() => {
    const savedOrders = localStorage.getItem("threadsOrders");
    return savedOrders ? JSON.parse(savedOrders) : [];
  });

  useEffect(() => {
    localStorage.setItem("threads-bag", JSON.stringify(bag));
  }, [bag]);

  useEffect(() => {
    localStorage.setItem("threadsOrders", JSON.stringify(orders));
  }, [orders]);

  const addToBag = (product, size) => {
    setBag((previousBag) => {
      const existing = previousBag.find(
        (item) => item.id === product.id && item.size === size
      );

      if (existing) {
        return previousBag.map((item) =>
          item.id === product.id && item.size === size
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...previousBag, { ...product, size, quantity: 1 }];
    });
  };

  const bagCount = bag.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const subtotal = bag.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const deliveryFee = subtotal >= 999 || subtotal === 0 ? 0 : 49;

  const couponDiscount = appliedCoupon
    ? appliedCoupon.type === "flat"
      ? Math.min(appliedCoupon.discount, subtotal)
      : Math.min(
          (subtotal * appliedCoupon.discount) / 100,
          appliedCoupon.cap || Infinity,
          subtotal
        )
    : 0;

  const finalTotal = Math.max(
    0,
    subtotal + deliveryFee - couponDiscount
  );

  const handleOrderSuccess = (method) => {
    const newOrder = {
      id: "THR" + Math.floor(100000 + Math.random() * 900000),
      date: new Date().toLocaleDateString(),
      dateTime: new Date().toLocaleString(),
      estimatedDelivery: new Date(
        Date.now() + 5 * 24 * 60 * 60 * 1000
      ).toLocaleDateString(),
      items: [...bag],
      subtotal,
      deliveryFee,
      couponDiscount,
      total: finalTotal,
      payment: method,
      status: "Confirmed",
    };

    setOrders((previousOrders) => [
      ...previousOrders,
      newOrder,
    ]);

    setPage("success");
  };

  const latestOrder = orders.length > 0
    ? orders[orders.length - 1]
    : null;

  return (
    <>
      <Header
        bagCount={bagCount}
        onBagClick={() => setPage("bag")}
        onOrdersClick={() => setPage("orders")}
      />

      {page === "listing" && (
        <Listing onAddToBag={addToBag} />
      )}

      {page === "bag" && (
        <Bag
          bag={bag}
          setBag={setBag}
          appliedCoupon={appliedCoupon}
          setAppliedCoupon={setAppliedCoupon}
          onContinueShopping={() => setPage("listing")}
          onCouponClick={() => setPage("coupons")}
          onCheckout={() => setPage("checkout")}
        />
      )}

      {page === "coupons" && (
        <Coupons
          subtotal={subtotal}
          appliedCoupon={appliedCoupon}
          setAppliedCoupon={setAppliedCoupon}
          onBack={() => setPage("bag")}
        />
      )}

      {page === "checkout" && (
        <Checkout
          total={finalTotal}
          onBack={() => setPage("bag")}
          onSuccess={handleOrderSuccess}
        />
      )}

      {page === "success" && (
        <Success
          order={latestOrder}
          onContinueShopping={() => {
            setBag([]);
            setAppliedCoupon(null);
            setPage("listing");
          }}
        />
      )}

      {page === "orders" && (
        <Orders
          orders={orders}
          onContinueShopping={() => setPage("listing")}
        />
      )}
    </>
  );
}

export default App;
