import { useEffect, useState } from "react";
import axios from "axios";
import DepthCarousel from "./DepthCarousel";
import Header from "./Header";

function Carts() {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    axios
      .get("https://dummyjson.com/carts?limit=15")
      .then((res) => {
        const seenIds = new Set();
        const uniqueItems = [];

        res.data.carts.forEach((cart) => {
          cart.products.forEach((item) => {
            if (!seenIds.has(item.id)) {
              seenIds.add(item.id);
              uniqueItems.push(item);
            }
          });
        });

        setCartItems(uniqueItems);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  const carouselItems = cartItems.map((item) => ({
    image: item.thumbnail,
    alt: item.title,
    title: item.title,
    price: item.price,
    quantity: item.quantity,
    discountPercentage: item.discountPercentage,
    total: Number(item.total).toFixed(2),
    discountedTotal: Number(item.discountedTotal).toFixed(2),
  }));

  return (
    <>
    <Header/>
      <h1>CARTS</h1>

      {carouselItems.length > 0 ? (
        <div style={{ height: "500px", position: "relative" }}>
          <DepthCarousel
            items={carouselItems}
            depth={220}
            spread={90}
            tilt={22}
            tiltDirection="right"
            perspective={1400}
            visibleCards={4}
            falloff={0.2}
            blur={6}
            autoplay={false}
            loop
            cardWidth={300}
            cardHeight={380}
            radius={18}
            tint="#05060a"
            duration={700}
            ease="power3.out"
            autoplayDelay={3200}
            showControls
            showIndicators
          />
        </div>
      ) : (
        <h2>Loading...</h2>
      )}
    </>
  );
}

export default Carts;