import { useState } from "react";
import Header from "./components/Header";
import MainContent from "./components/MainContent";

function App() {
  const [cart, setCart] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);

  // Sample products data
  const [products] = useState([
    {
      id: 1,
      name: "Samurai King Resting",
      image: "/assets/images/hero-img.jpg",
      category: "Food",
      price: 10000.0,
      photoOfTheDay: true,
    },
    {
      id: 2,
      name: "Red Bench",
      image: "/assets/images/Red-Bench.png",
      category: "People",
      price: 3.89,
      bestSeller: true,
    },
    {
      id: 3,
      name: "Egg Balloon",
      image: "/assets/images/Egg-Balloon.jpg",
      category: "Food",
      price: 93.89,
    },
    {
      id: 4,
      name: "Egg Balloon",
      image: "/assets/images/Egg-Balloon.jpg",
      category: "Food",
      price: 93.89,
    },
    {
      id: 5,
      name: "Man",
      image: "/assets/images/pexels-photo.png",
      category: "People",
      price: 100.0,
    },
    {
      id: 6,
      name: "Architecture",
      image: "/assets/images/Architecture.jpg",
      category: "Landmarks",
      price: 101.0,
    },
    {
      id: 7,
      name: "Architecture",
      image: "/assets/images/Architecture.jpg",
      category: "Landmarks",
      price: 101.0,
    },
  ]);

  const addToCart = (id) => {
    const isInCart = cart.find((item) => item.id === id);

    if (isInCart) return;

    // find product by id
    const product = products.find((item) => item.id === id);
    if (product) {
      setCart((prevCart) => [...prevCart, product]);
    }
  };

  return (
    <>
      <Header cart={cart} setCart={setCart} />
      <MainContent
        products={filteredProducts.length ? filteredProducts : products}
        unDampedProducts={products}
        addToCart={addToCart}
        setFilteredProducts={setFilteredProducts}
      />
    </>
  );
}

export default App;
