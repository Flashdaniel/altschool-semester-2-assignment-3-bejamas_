import HeroProduct from "./features/HeroProduct";
import ProductsContainer from "./features/ProductsContainer";

function MainContent({ products = [], addToCart }) {
  return (
    <main className="container content">
      <HeroProduct addToCart={addToCart} />
      <ProductsContainer products={products} addToCart={addToCart} />
    </main>
  );
}

export default MainContent;
