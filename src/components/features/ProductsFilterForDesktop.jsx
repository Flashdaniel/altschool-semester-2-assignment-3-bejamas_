import { useState } from "react";

function ProductsFilterForDesktop({ unDampedProducts, setFilteredProducts }) {
  const [selected, setSelected] = useState([]);

  function handleCheckboxChange(event) {
    const { value, checked } = event.target;
    let updatedSelected = [...selected];

    if (checked) {
      updatedSelected.push(value);
    } else {
      updatedSelected = updatedSelected.filter((item) => item !== value);
    }

    setSelected(updatedSelected);

    if (updatedSelected.length > 0) {
      const filteredProducts = unDampedProducts.filter((product) => {
        if (product.price < 20 && updatedSelected.includes("Lower then $20")) {
          return true;
        } else if (
          product.price >= 20 &&
          product.price <= 100 &&
          updatedSelected.includes("$20 - $100")
        ) {
          return true;
        } else if (
          product.price > 100 &&
          product.price <= 200 &&
          updatedSelected.includes("$100 - $200")
        ) {
          return true;
        } else if (
          product.price > 200 &&
          updatedSelected.includes("More than $200")
        ) {
          return true;
        } else if (updatedSelected.includes(product.category)) {
          return true;
        }
        return false;
      });

      setFilteredProducts(filteredProducts);
    } else {
      setFilteredProducts([]);
    }
  }

  return (
    <div className="product_filter product_none-dialog-filter font-size-18">
      <section>
        <h2 className="filter-title flexbox">
          <span>Category</span>
        </h2>
        <ul className="product_category">
          <li className="product_filter-item gridbox">
            <input
              type="checkbox"
              className="filter-checkbox"
              value="People"
              onChange={handleCheckboxChange}
            />
            <span className="checkbox"></span>
            <span className="filter-label">People</span>
          </li>
          <li className="product_filter-item gridbox">
            <input
              type="checkbox"
              className="filter-checkbox"
              value="Premium"
              onChange={handleCheckboxChange}
            />
            <span className="checkbox"></span>
            <span className="filter-label">Premium</span>
          </li>
          <li className="product_filter-item gridbox">
            <input
              type="checkbox"
              className="filter-checkbox"
              value="Pets"
              onChange={handleCheckboxChange}
            />
            <span className="checkbox"></span>
            <span className="filter-label">Pets</span>
          </li>
          <li className="product_filter-item gridbox">
            <input
              type="checkbox"
              className="filter-checkbox"
              value="Food"
              onChange={handleCheckboxChange}
            />
            <span className="checkbox"></span>
            <span className="filter-label">Food</span>
          </li>
          <li className="product_filter-item gridbox">
            <input
              type="checkbox"
              className="filter-checkbox"
              value="Landmarks"
              onChange={handleCheckboxChange}
            />
            <span className="checkbox"></span>
            <span className="filter-label">Landmarks</span>
          </li>
          <li className="product_filter-item gridbox">
            <input
              type="checkbox"
              className="filter-checkbox"
              value="Cities"
              onChange={handleCheckboxChange}
            />
            <span className="checkbox"></span>
            <span className="filter-label">Cities</span>
          </li>
          <li className="product_filter-item gridbox">
            <input
              type="checkbox"
              className="filter-checkbox"
              value="Nature"
              onChange={handleCheckboxChange}
            />
            <span className="checkbox"></span>
            <span className="filter-label">Nature</span>
          </li>
        </ul>
      </section>

      <section>
        <h2 className="filter-title mb-60">Price range</h2>
        <ul className="product_price">
          <li className="product_filter-item gridbox">
            <input
              type="checkbox"
              className="filter-checkbox"
              value="Lower then $20"
              onChange={handleCheckboxChange}
            />
            <span className="checkbox"></span>
            <span className="filter-label">Lower than $20</span>
          </li>
          <li className="product_filter-item gridbox">
            <input
              type="checkbox"
              className="filter-checkbox"
              value="$20 - $100"
              onChange={handleCheckboxChange}
            />
            <span className="checkbox"></span>
            <span className="filter-label">$20 - $100</span>
          </li>
          <li className="product_filter-item gridbox">
            <input
              type="checkbox"
              className="filter-checkbox"
              value="$100 - $200"
              onChange={handleCheckboxChange}
            />
            <span className="checkbox"></span>
            <span className="filter-label">$100 - $200</span>
          </li>
          <li className="product_filter-item gridbox">
            <input
              type="checkbox"
              className="filter-checkbox"
              value="More than $200"
              onChange={handleCheckboxChange}
            />
            <span className="checkbox"></span>
            <span className="filter-label">More than $200</span>
          </li>
        </ul>
      </section>
    </div>
  );
}

export default ProductsFilterForDesktop;
