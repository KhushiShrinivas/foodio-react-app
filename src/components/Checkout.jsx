import { useState } from "react";
import toast from "react-hot-toast";

const Checkout = ({ total, setCart }) => {

  const [name, setName] = useState("");

  const [phone, setPhone] = useState("");

  const [address, setAddress] = useState("");

  const [orderInfo, setOrderInfo] =
    useState(null);

  const handleOrder = () => {

    if (total === 0) {
    toast.error(
  "Please add items to cart"
);

      return;
    }

    if (
      !name ||
      !phone ||
      !address
    ) {
     toast.error(
 "Please fill all details"
);

      return;
    }

    if (phone.length !== 10) {

toast.error(
 "Enter valid phone number"
);

      return;
    }

    const orderId =
      "FD" +
      Math.floor(
        1000 + Math.random() * 9000
      );

    const deliveryTime =
      20 + Math.floor(Math.random() * 15);

    setOrderInfo({
      orderId,
      deliveryTime,
    });

 toast.success(
`Order ${orderId} placed successfully`
);

    setCart([]);

    setName("");

    setPhone("");

    setAddress("");
  };

  return (
    <div className="checkout">

      <h2>Checkout 💳</h2>

      <input
        type="text"
        placeholder="Full Name"
        value={name}
        onChange={(e) =>
          setName(e.target.value)
        }
      />

      <input
        type="tel"
        placeholder="Phone Number"
        value={phone}
        onChange={(e) =>
          setPhone(e.target.value)
        }
      />

      <textarea
        placeholder="Delivery Address"
        value={address}
        onChange={(e) =>
          setAddress(e.target.value)
        }
      />

      <h3>
        Total Amount : ₹{total}
      </h3>

      <p>
        Scan QR Code to Complete Payment
      </p>

      <img
        className="qr-image"
        src="https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=FoodioPayment"
        alt="QR Code"
      />

      <button
        className="order-btn"
        onClick={handleOrder}
      >
        Place Order
      </button>

      {orderInfo && (

        <div className="success-box">

          <h3>
            ✅ Order Confirmed
          </h3>

          <p>
            📦 Order ID :
            {" "}
            {orderInfo.orderId}
          </p>

          <p>
            🚚 Delivery in
            {" "}
            {orderInfo.deliveryTime}
            {" "}
            mins
          </p>

          <p>
            📩 Confirmation prepared
            for +91 {phone}
          </p>

        </div>

      )}

    </div>
  );
};

export default Checkout;