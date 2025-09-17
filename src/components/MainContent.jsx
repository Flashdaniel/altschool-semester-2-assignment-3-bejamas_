import HeroProduct from "./features/HeroProduct";
import ProductsContainer from "./features/ProductsContainer";

function MainContent() {
  return (
    <main className="container content">
      <HeroProduct />
      <ProductsContainer />
    </main>
  );
}

export default MainContent;
