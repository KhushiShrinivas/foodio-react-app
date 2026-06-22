const Navbar = ({ cart, handleLogout }) => {
  return (
    <div className="navbar">

      <h1>🍔 Food App</h1>

      <div className="nav-right">

        <span className="cart-count">
          🛒 {cart.length}
        </span>

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>

      </div>

    </div>
  );
};

export default Navbar;