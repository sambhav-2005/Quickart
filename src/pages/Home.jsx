import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

const products = [
  {
    id: 1,
    title: "AIR FORCE",
    price: 119,
    colors: [
      { code: "black", img: "/img/air.png" },
      { code: "darkblue", img: "/img/air2.png" },
    ],
  },
  {
    id: 2,
    title: "AIR JORDAN",
    price: 149,
    colors: [
      { code: "lightgray", img: "/img/jordan.png" },
      { code: "green", img: "/img/jordan2.png" },
    ],
  },
  {
    id: 3,
    title: "BLAZER",
    price: 109,
    colors: [
      { code: "lightgray", img: "/img/blazer.png" },
      { code: "green", img: "/img/blazer2.png" },
    ],
  },
  {
    id: 4,
    title: "CRATER",
    price: 129,
    colors: [
      { code: "black", img: "/img/crater.png" },
      { code: "lightgray", img: "/img/crater2.png" },
    ],
  },
  {
    id: 5,
    title: "HIPPIE",
    price: 99,
    colors: [
      { code: "gray", img: "/img/hippie.png" },
      { code: "black", img: "/img/hippie2.png" },
    ],
  },
];

export default function Home() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedColorIndex, setSelectedColorIndex] = useState(0);
  const [selectedSizeIndex, setSelectedSizeIndex] = useState(null);
  const [paymentOpen, setPaymentOpen] = useState(false);
  const {
    addItem,
    openCart,
    totals,
    paymentOpen: cartPaymentOpen,
    closePayment,
    openPayment,
  } = useCart();

  const choosenProduct = products[currentIndex];
  const sliderTransformStyle = useMemo(
    () => ({ transform: `translateX(${-100 * currentIndex}vw)` }),
    [currentIndex]
  );

  function onMenuClick(index) {
    setCurrentIndex(index);
    setSelectedColorIndex(0);
    setSelectedSizeIndex(null);
  }

  function validateCard() {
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
    return true;
  }

  return (
    <>
      <nav id="nav">
        <div className="navTop">
          <div className="navItem">
            <h2 style={{ margin: 0 }}>Quickart</h2>
          </div>
          <div className="navRight">
            <Link className="navAuthBtn" to="/login">
              Login
            </Link>
            <Link className="navAuthBtn" to="/signup">
              Signup
            </Link>
            <button className="cartButton" onClick={openCart}>
              Cart
              {totals.count > 0 && (
                <span className="cartCount">{totals.count}</span>
              )}
            </button>
          </div>
        </div>
        <div className="navBottom">
          {["AIR FORCE", "JORDAN", "BLAZER", "CRATER", "HIPPIE"].map(
            (name, idx) => (
              <h3
                key={name}
                className="menuItem"
                onClick={() => onMenuClick(idx)}
              >
                {name}
              </h3>
            )
          )}
        </div>
      </nav>

      <div className="slider">
        <div className="sliderWrapper" style={sliderTransformStyle}>
          {products.map((p, idx) => (
            <div key={p.id} className="sliderItem">
              <img src={p.colors[0].img} alt="" className="sliderImg" />
              <div className="sliderBg"></div>
              <h1 className="sliderTitle">
                {p.title}
                <br /> NEW
                <br /> SEASON
              </h1>
              <h2 className="sliderPrice">${p.price}</h2>
              <a href="#product">
                <button className="buyButton">BUY NOW!</button>
              </a>
            </div>
          ))}
        </div>
      </div>

      <div className="features">
        <div className="feature">
          <img src="/img/shipping.png" alt="" className="featureIcon" />
          <span className="featureTitle">FREE SHIPPING</span>
          <span className="featureDesc">
            Free worldwide shipping on all orders.
          </span>
        </div>
        <div className="feature">
          <img className="featureIcon" src="/img/return.png" alt="" />
          <span className="featureTitle">30 DAYS RETURN</span>
          <span className="featureDesc">
            No question return and easy refund in 14 days.
          </span>
        </div>
        <div className="feature">
          <img className="featureIcon" src="/img/gift.png" alt="" />
          <span className="featureTitle">GIFT CARDS</span>
          <span className="featureDesc">
            Buy gift cards and use coupon codes easily.
          </span>
        </div>
        <div className="feature">
          <img className="featureIcon" src="/img/contact.png" alt="" />
          <span className="featureTitle">CONTACT US!</span>
          <span className="featureDesc">
            Keep in touch via email and support system.
          </span>
        </div>
      </div>

      <div className="product" id="product">
        <img
          src={choosenProduct.colors[selectedColorIndex].img}
          alt=""
          className="productImg"
        />
        <div className="productDetails">
          <h1 className="productTitle">{choosenProduct.title}</h1>
          <h2 className="productPrice">${choosenProduct.price}</h2>
          <p className="productDesc">
            Lorem ipsum dolor sit amet consectetur impal adipisicing elit. Alias
            assumenda dolorum doloremque sapiente aliquid aperiam.
          </p>
          <div className="colors">
            {choosenProduct.colors.map((c, i) => (
              <div
                key={c.code}
                className="color"
                style={{ backgroundColor: c.code }}
                onClick={() => setSelectedColorIndex(i)}
              ></div>
            ))}
          </div>
          <div className="sizes">
            {[42, 43, 44].map((s, i) => (
              <div
                key={s}
                className="size"
                onClick={() => setSelectedSizeIndex(i)}
                style={
                  selectedSizeIndex === i
                    ? { backgroundColor: "black", color: "white" }
                    : {}
                }
              >
                {s}
              </div>
            ))}
          </div>
          <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
            <button
              className="productButton"
              onClick={() =>
                addItem({
                  id: choosenProduct.id,
                  title: choosenProduct.title,
                  price: choosenProduct.price,
                  image: choosenProduct.colors[selectedColorIndex].img,
                  color: choosenProduct.colors[selectedColorIndex].code,
                  size:
                    selectedSizeIndex !== null
                      ? [42, 43, 44][selectedSizeIndex]
                      : 42,
                })
              }
            >
              ADD TO CART
            </button>
            <button
              className="productButton"
              onClick={() => {
                setPaymentOpen(true);
                openPayment();
              }}
            >
              BUY NOW!
            </button>
          </div>
        </div>
        {/* Payment modal moved to global component rendered at app root */}
      </div>

      <div className="gallery">
        <div className="galleryItem">
          <h1 className="galleryTitle">Be Yourself!</h1>
          <img
            src="https://images.pexels.com/photos/9295809/pexels-photo-9295809.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=500"
            alt=""
            className="galleryImg"
          />
        </div>
        <div className="galleryItem">
          <img
            src="https://images.pexels.com/photos/1040427/pexels-photo-1040427.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=500"
            alt=""
            className="galleryImg"
          />
          <h1 className="galleryTitle">
            This is the First Day of Your New Life
          </h1>
        </div>
        <div className="galleryItem">
          <h1 className="galleryTitle">Just Do it!</h1>
          <img
            src="https://images.pexels.com/photos/7856965/pexels-photo-7856965.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=500"
            alt=""
            className="galleryImg"
          />
        </div>
      </div>

      <div className="newSeason">
        <div className="nsItem">
          <img
            src="https://images.pexels.com/photos/4753986/pexels-photo-4753986.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=500"
            alt=""
            className="nsImg"
          />
        </div>
        <div className="nsItem">
          <h3 className="nsTitleSm">WINTER NEW ARRIVALS</h3>
          <h1 className="nsTitle">New Season</h1>
          <h1 className="nsTitle">New Collection</h1>
          <a href="#nav">
            <button className="nsButton">CHOOSE YOUR STYLE</button>
          </a>
        </div>
        <div className="nsItem">
          <img
            src="https://images.pexels.com/photos/7856965/pexels-photo-7856965.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=500"
            alt=""
            className="nsImg"
          />
        </div>
      </div>

      <footer>
        <div className="footerLeft">
          <div className="footerMenu">
            <h1 className="fMenuTitle">About Us</h1>
            <ul className="fList">
              <li className="fListItem">Company</li>
              <li className="fListItem">Contact</li>
              <li className="fListItem">Careers</li>
              <li className="fListItem">Affiliates</li>
              <li className="fListItem">Stores</li>
            </ul>
          </div>
          <div className="footerMenu">
            <h1 className="fMenuTitle">Useful Links</h1>
            <ul className="fList">
              <li className="fListItem">Support</li>
              <li className="fListItem">Refund</li>
              <li className="fListItem">FAQ</li>
              <li className="fListItem">Feedback</li>
              <li className="fListItem">Stories</li>
            </ul>
          </div>
          <div className="footerMenu">
            <h1 className="fMenuTitle">Products</h1>
            <ul className="fList">
              <li className="fListItem">Air Force</li>
              <li className="fListItem">Air Jordan</li>
              <li className="fListItem">Blazer</li>
              <li className="fListItem">Crater</li>
              <li className="fListItem">Hippie</li>
            </ul>
          </div>
        </div>
        <div className="footerRight">
          <div className="footerRightMenu">
            <h1 className="fMenuTitle">Subscribe to our newsletter</h1>
            <div className="fMail">
              <input
                type="text"
                placeholder="your@email.com"
                className="fInput"
              />
              <button className="fButton">Join!</button>
            </div>
          </div>
          <div className="footerRightMenu">
            <h1 className="fMenuTitle">Follow Us</h1>
            <div className="fIcons">
              <img src="/img/facebook.png" alt="" className="fIcon" />
              <img src="/img/twitter.png" alt="" className="fIcon" />
              <img src="/img/instagram.png" alt="" className="fIcon" />
              <img src="/img/whatsapp.png" alt="" className="fIcon" />
            </div>
          </div>
          <div className="footerRightMenu">
            <span className="copyright">@pushkar. All rights reserved.</span>
          </div>
        </div>
      </footer>
    </>
  );
}
