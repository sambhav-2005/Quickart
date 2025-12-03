import { useCart } from "../context/CartContext.jsx";

export default function PaymentModal() {
  const { paymentOpen, closePayment } = useCart();
  if (!paymentOpen) return null;

  function validate_card() {
    const cardNumber = (document.getElementById("cdn")?.value || "").replace(
      /\s/g,
      ""
    );
    const cvv = document.getElementById("cvv")?.value || "";
    if (cardNumber.length !== 12 || isNaN(cardNumber)) {
      alert("Card number must be exactly 12 digits.");
      return false;
    }
    if (cvv.length !== 3 || isNaN(cvv)) {
      alert("CVV must be exactly 3 digits.");
      return false;
    }
    alert("Payment processed successfully!");
    closePayment();
    return true;
  }

  return (
    <>
      <div className="cartDrawerBackdrop" onClick={closePayment}></div>
      <div
        style={{
          position: "fixed",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          pointerEvents: "none",
        }}
      >
        <div
          className="payment"
          style={{
            display: "flex",
            position: "fixed",
            width: 500,
            height: 500,
            pointerEvents: "auto",
          }}
        >
          <h1 className="payTitle">Personal Information</h1>
          <label>Name and Surname</label>
          <input type="text" placeholder="John Doe" className="payInput" />
          <label>Phone Number</label>
          <input type="text" placeholder="+1 234 5678" className="payInput" />
          <label>Address</label>
          <input
            type="text"
            placeholder="Elton St 21 22-145"
            className="payInput"
          />
          <h1 className="payTitle">Card Information</h1>
          <div className="cardIcons">
            <img src="/img/visa.png" width="40" alt="" className="cardIcon" />
            <img src="/img/master.png" alt="" width="40" className="cardIcon" />
          </div>
          <input
            type="text"
            className="payInput"
            id="cdn"
            placeholder="Card Number"
          />
          <div className="cardInfo">
            <input type="text" placeholder="mm" className="payInput sm" />
            <input type="text" placeholder="yyyy" className="payInput sm" />
            <input
              type="password"
              placeholder="cvv"
              className="payInput sm"
              id="cvv"
            />
          </div>
          <button type="submit" className="payButton" onClick={validate_card}>
            Checkout!
          </button>
          <span className="close" onClick={closePayment}>
            X
          </span>
        </div>
      </div>
    </>
  );
}

