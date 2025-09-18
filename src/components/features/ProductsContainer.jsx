import FilterDialogForMobile from "./FilterDialogForMobile";
import Pagination from "./Pagination";
import ProductsFilterForDesktop from "./ProductsFilterForDesktop";
import ProductsList from "./ProductsList";
import SortSelect from "./SortSelect";

function ProductsContainer({ products = [], addToCart }) {
  return (
    <aside className="products" aria-labelledby="products">
      <section className="products_header flexbox">
        <h2 id="products" className="products_breadcrums">
          <span className="products_breadcrum">Photography /</span>
          <span className="products_breadcrum">Premium Photos</span>
        </h2>
        <button className="btn icon-btn product_filter-btn">
          <img
            className="icon products_filters-icon"
            src="/assets/images/icons/filter-icon.svg"
            alt="filter icon"
            role="img"
            width="29"
            height="29"
          />
        </button>
        <SortSelect />
        <FilterDialogForMobile />
      </section>
      <section className="products_list-container flexbox">
        <ProductsFilterForDesktop />
        <ProductsList products={products} addToCart={addToCart} />
      </section>
      <Pagination />
    </aside>
  );
}

export default ProductsContainer;
