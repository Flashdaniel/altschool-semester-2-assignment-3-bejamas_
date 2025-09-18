import { createPortal } from "react-dom";

function FilterDialogForMobile() {
  return createPortal(
    <dialog className="product_filter product_dialog-filter">
      <section>
        <h2
          className="filter-title font-size-34 flexbox"
          style={{ display: "flex", justifyContent: "space-between" }}
        >
          <span>Filter</span>
          <button
            className="btn icon-btn filter-close-btn"
            style={{ fontSize: "2rem" }}
          >
            X
          </button>
        </h2>
        <ul className="product_category">
          <li className="product_filter-item gridbox">
            <input type="checkbox" className="filter-checkbox" value="People" />
            <span className="checkbox"></span>
            <span className="filter-label">People</span>
          </li>
          <li className="product_filter-item gridbox">
            <input
              type="checkbox"
              className="filter-checkbox"
              value="Premium"
            />
            <span className="checkbox"></span>
            <span className="filter-label">Premium</span>
          </li>
          <li className="product_filter-item gridbox">
            <input type="checkbox" className="filter-checkbox" value="Pets" />
            <span className="checkbox"></span>
            <span className="filter-label">Pets</span>
          </li>
          <li className="product_filter-item gridbox">
            <input type="checkbox" className="filter-checkbox" value="Food" />
            <span className="checkbox"></span>
            <span className="filter-label">Food</span>
          </li>
          <li className="product_filter-item gridbox">
            <input
              type="checkbox"
              className="filter-checkbox"
              value="Landmarks"
            />
            <span className="checkbox"></span>
            <span className="filter-label">Landmarks</span>
          </li>
          <li className="product_filter-item gridbox">
            <input type="checkbox" className="filter-checkbox" value="Cities" />
            <span className="checkbox"></span>
            <span className="filter-label">Cities</span>
          </li>
          <li className="product_filter-item gridbox">
            <input type="checkbox" className="filter-checkbox" value="Nature" />
            <span className="checkbox"></span>
            <span className="filter-label">Nature</span>
          </li>
        </ul>
      </section>

      <section>
        <h2 className="filter-title font-size-34">Price range</h2>
        <ul className="product_price">
          <li className="product_filter-item gridbox">
            <input
              type="checkbox"
              className="filter-checkbox"
              value="Lower then $20"
            />
            <span className="checkbox"></span>
            <span className="filter-label">Lower than $20</span>
          </li>
          <li className="product_filter-item gridbox">
            <input
              type="checkbox"
              className="filter-checkbox"
              value="$20 - $100"
            />
            <span className="checkbox"></span>
            <span className="filter-label">$20 - $100</span>
          </li>
          <li className="product_filter-item gridbox">
            <input
              type="checkbox"
              className="filter-checkbox"
              value="$100 - $200"
            />
            <span className="checkbox"></span>
            <span className="filter-label">$100 - $200</span>
          </li>
          <li className="product_filter-item gridbox">
            <input
              type="checkbox"
              className="filter-checkbox"
              value="More than $200"
            />
            <span className="checkbox"></span>
            <span className="filter-label">More than $200</span>
          </li>
        </ul>
      </section>
      <div className="filter-btn-group flexbox">
        <button className="btn filter-btn-clear filter-btn-outline btn--outline">
          CLEAR
        </button>
        <button className="btn filter-btn-save filter-btn apply-filter-btn">
          SAVE
        </button>
      </div>
    </dialog>,
    document.body
  );
}

export default FilterDialogForMobile;
