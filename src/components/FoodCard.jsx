const FoodCard = ({
  item,
  addToCart,
  cart,
}) => {
  const cartItem = cart.find(
    (c) => c.id === item.id
  );

  const quantity = cartItem
    ? cartItem.quantity
    : 0;

  return (
    <div className="card">
      <img
        src={item.image}
        alt={item.name}
      />

      <div className="card-content">
        <h2>{item.name}</h2>

        <p className="price">
          ₹ {item.price}
        </p>

        <p className="category">
          {item.category}
        </p>

        <button
          onClick={() =>
            addToCart(item)
          }
        >
          Add To Cart
        </button>

        {quantity > 0 && (
          <p className="qty-text">
            Added ✔ {quantity}
          </p>
        )}
      </div>
    </div>
  );
};

export default FoodCard;