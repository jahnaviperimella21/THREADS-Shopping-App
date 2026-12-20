

import { ShoppingBag, Search, Heart } from "lucide-react";

function Header({ bagCount, onBagClick, onOrdersClick }) {
  return (
    <header className="header">
      <div className="logo">THREADS<span>.</span></div>

      <nav>
        <a href="#home">Home</a>
        <a href="#products">Shop</a>
        <a href="#about">About</a>
        <button onClick={onOrdersClick}>My Orders</button>
      </nav>

      <div className="header-icons">
        <Search />
        <Heart />
        <button className="bag-button" onClick={onBagClick}>
          <ShoppingBag />
          <span>Bag ({bagCount})</span>
        </button>
      </div>
    </header>
  );
}

export default Header;
