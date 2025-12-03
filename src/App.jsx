import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import "./index.css";
import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import { CartProvider } from "./context/CartContext.jsx";
import CartDrawer from "./components/CartDrawer.jsx";
import PaymentModal from "./components/PaymentModal.jsx";

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route
            path="*"
            element={
              <div style={{ padding: 40 }}>
                <h2>Page not found</h2>
                <Link to="/">Go Home</Link>
              </div>
            }
          />
        </Routes>
        <CartDrawer />
        <PaymentModal />
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;
