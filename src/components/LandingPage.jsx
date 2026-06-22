const LandingPage = ({
  setShowLogin,
  setShowLanding,
}) => {
  return (
    <div className="landing">
      {/* NAVBAR */}
      <div className="landing-navbar">
        <h1 className="logo">
          🍔 Foodio
        </h1>

        <div className="nav-buttons">
          <button
            onClick={() => {
              setShowLanding(false);
              setShowLogin(true);
            }}
          >
            Login
          </button>

          <button
            className="signup-btn"
            onClick={() => {
              setShowLanding(false);
              setShowLogin(false);
            }}
          >
            Sign Up
          </button>
        </div>
      </div>

      {/* HERO SECTION */}
      <div className="hero">
        <div className="hero-left">
          <h1>
            Delicious <span>Food</span>
          </h1>

          <p>
            Order your favorite meals
            anytime and anywhere with
            Foodio.
          </p>

          <button
            className="order-btn"
            onClick={() => {
              alert(
                "Please Login / Signup First"
              );
            }}
          >
            Order Now →
          </button>
        </div>

        <div className="hero-right">
          <img
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836"
            alt="food"
          />
        </div>
      </div>
    </div>
  );
};

export default LandingPage;