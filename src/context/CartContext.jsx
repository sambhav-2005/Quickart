import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
} from "react";

const CartContext = createContext(null);

function cartReducer(state, action) {
  switch (action.type) {
    case "INIT": {
      return { ...state, items: action.payload || [] };
    }
    case "ADD": {
      const { id, title, price, image, color, size } = action.payload;
      const key = `${id}-${color}-${size}`;
      const idx = state.items.findIndex((i) => i.key === key);
      let items;
      if (idx >= 0) {
        items = state.items.map((i, j) =>
          j === idx ? { ...i, qty: i.qty + 1 } : i
        );
      } else {
        items = [
          ...state.items,
          { key, id, title, price, image, color, size, qty: 1 },
        ];
      }
      return { ...state, items };
    }
    case "REMOVE": {
      const key = action.payload;
      return { ...state, items: state.items.filter((i) => i.key !== key) };
    }
    case "UPDATE_QTY": {
      const { key, qty } = action.payload;
      const items = state.items.map((i) =>
        i.key === key ? { ...i, qty: Math.max(1, qty) } : i
      );
      return { ...state, items };
    }
    case "CLEAR": {
      return { ...state, items: [] };
    }
    case "OPEN": {
      return { ...state, open: true };
    }
    case "CLOSE": {
      return { ...state, open: false };
    }
    case "OPEN_PAYMENT": {
      return { ...state, paymentOpen: true };
    }
    case "CLOSE_PAYMENT": {
      return { ...state, paymentOpen: false };
    }
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, {
    items: [],
    open: false,
    paymentOpen: false,
  });

  useEffect(() => {
    try {
      const raw = localStorage.getItem("quickart_cart_v1");
      if (raw) {
        dispatch({ type: "INIT", payload: JSON.parse(raw) });
      }
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("quickart_cart_v1", JSON.stringify(state.items));
    } catch {}
  }, [state.items]);

  const totals = useMemo(() => {
    const subtotal = state.items.reduce((sum, i) => sum + i.price * i.qty, 0);
    return {
      subtotal,
      total: subtotal,
      count: state.items.reduce((n, i) => n + i.qty, 0),
    };
  }, [state.items]);

  const value = useMemo(
    () => ({
      items: state.items,
      open: state.open,
      paymentOpen: state.paymentOpen,
      totals,
      addItem: (item) => dispatch({ type: "ADD", payload: item }),
      removeItem: (key) => dispatch({ type: "REMOVE", payload: key }),
      updateQty: (key, qty) =>
        dispatch({ type: "UPDATE_QTY", payload: { key, qty } }),
      clear: () => dispatch({ type: "CLEAR" }),
      openCart: () => dispatch({ type: "OPEN" }),
      closeCart: () => dispatch({ type: "CLOSE" }),
      openPayment: () => dispatch({ type: "OPEN_PAYMENT" }),
      closePayment: () => dispatch({ type: "CLOSE_PAYMENT" }),
    }),
    [state.items, state.open, state.paymentOpen, totals]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within CartProvider");
  }
  return ctx;
}
