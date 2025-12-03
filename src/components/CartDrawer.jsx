import { useCart } from "../context/CartContext.jsx";

export default function CartDrawer() {
  const {
    open,
    closeCart,
    items,
    totals,
    updateQty,
    removeItem,
    clear,
    openPayment,
  } = useCart();
  if (!open) return null;
  return (
    <>
      <div className="cartDrawerBackdrop" onClick={closeCart}></div>
      <div className="cartDrawer">
        <div className="cartHeader">
          <div>Cart</div>
          <button className="fButton" onClick={closeCart}>
            Close
          </button>
        </div>
        <div className="cartItems">
          {items.length === 0 ? (
            <div>Cart is empty.</div>
          ) : (
            items.map((it) => (
              <div key={it.key} className="cartItem">
                <img src={it.image} alt="" />
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700 }}>{it.title}</div>
                  <div style={{ color: "#666", fontSize: 12 }}>
                    Color: {it.color} · Size: {it.size}
                  </div>
                  <div style={{ marginTop: 6 }}>
                    <input
                      type="number"
                      min={1}
                      value={it.qty}
                      onChange={(e) =>
                        updateQty(it.key, parseInt(e.target.value || "1", 10))
                      }
                      style={{ width: 64, padding: 6 }}
                    />
                    <button
                      className="fButton"
                      style={{ marginLeft: 8 }}
                      onClick={() => removeItem(it.key)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
                <div style={{ fontWeight: 700 }}>
                  ${(it.price * it.qty).toFixed(2)}
                </div>
              </div>
            ))
          )}
        </div>
        <div className="cartFooter">
          <div className="row">
            <span>Subtotal</span>
            <span>${totals.subtotal.toFixed(2)}</span>
          </div>
          <button
            className="cartCheckout"
            onClick={() => {
              closeCart();
              openPayment();
            }}
          >
            Checkout
          </button>
        </div>
      </div>
    </>
  );
}
