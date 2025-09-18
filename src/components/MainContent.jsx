import HeroProduct from "./features/HeroProduct";
import ProductsContainer from "./features/ProductsContainer";

function MainContent({
  products = [],
  unDampedProducts,
  addToCart,
  setFilteredProducts,
}) {
  return (
    <main className="container content">
      <HeroProduct addToCart={addToCart} />
      <ProductsContainer
        products={products}
        unDampedProducts={unDampedProducts}
        addToCart={addToCart}
        setFilteredProducts={setFilteredProducts}
      />
    </main>
  );
}

export default MainContent;
