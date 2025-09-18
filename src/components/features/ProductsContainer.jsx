import { useEffect } from "react";
import FilterDialogForMobile from "./FilterDialogForMobile";
import Pagination from "./Pagination";
import ProductsFilterForDesktop from "./ProductsFilterForDesktop";
import ProductsList from "./ProductsList";
import SortSelect from "./SortSelect";

function ProductsContainer({
  products = [],
  unDampedProducts,
  addToCart,
  setFilteredProducts,
}) {
  useEffect(() => {
    const filterDialog = document.querySelector(".product_dialog-filter");

    // Open modal on click
    const openBtn = document.querySelector(".product_filter-btn");
    const openModal = () => {
      filterDialog.showModal();
    };

    openBtn.addEventListener("click", openModal);

    // Close modal on click
    const closeBtn = document.querySelector(".filter-close-btn");
    const closeModal = () => {
      filterDialog.close();
    };

    closeBtn.addEventListener("click", closeModal);

    // Filter products on modal save
    const applyFilterBtn = document.querySelector(".apply-filter-btn");
    applyFilterBtn.addEventListener("click", filter);

    function filter() {
      const checkboxes = document.querySelectorAll(
        ".product_dialog-filter .filter-checkbox"
      );
      const selected = [];
      checkboxes.forEach((checkbox) => {
        if (checkbox.checked) {
          selected.push(checkbox.value);
        }
      });

      if (selected.length > 0) {
        const filteredProductsPrice = products.filter((product) => {
          if (product.price < 20 && selected.includes("Lower then $20")) {
            return true;
          } else if (
            product.price >= 20 &&
            product.price <= 100 &&
            selected.includes("$20 - $100")
          ) {
            return true;
          } else if (
            product.price > 100 &&
            product.price <= 200 &&
            selected.includes("$100 - $200")
          ) {
            return true;
          } else if (
            product.price > 200 &&
            selected.includes("More than $200")
          ) {
            return true;
          }
          return false;
        });

        const filteredProductsCategory = products.filter((product) => {
          if (selected.includes(product.category)) {
            return true;
          }
          return false;
        });

        const finalFilteredProducts = [
          ...new Set([...filteredProductsPrice, ...filteredProductsCategory]),
        ];

        setFilteredProducts(finalFilteredProducts);
      } else {
        setFilteredProducts([]);
      }

      if (filterDialog) filterDialog.close();
    }

    const filterClearBtn = document.querySelector(".filter-btn-clear");

    function clearFilters() {
      const checkboxes = document.querySelectorAll(
        ".product_dialog-filter .filter-checkbox"
      );
      checkboxes.forEach((checkbox) => {
        checkbox.checked = false;
      });
      setFilteredProducts([]);
    }

    filterClearBtn.addEventListener("click", clearFilters);

    // clear up on component unmount
    return () => {
      openBtn.removeEventListener("click", openModal);
      closeBtn.removeEventListener("click", closeModal);
      applyFilterBtn.removeEventListener("click", filter);
      filterClearBtn.removeEventListener("click", clearFilters);
    };
  }, [products, setFilteredProducts]);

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
        <SortSelect
          products={products}
          setFilteredProducts={setFilteredProducts}
        />
        <FilterDialogForMobile />
      </section>
      <section className="products_list-container flexbox">
        <ProductsFilterForDesktop
          unDampedProducts={unDampedProducts}
          setFilteredProducts={setFilteredProducts}
        />
        <ProductsList products={products} addToCart={addToCart} />
      </section>
      <Pagination />
    </aside>
  );
}

export default ProductsContainer;
