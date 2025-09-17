import ProductMainDisplay from "./features/ProductMainDisplay";

function MainContent() {
  return (
    <main className="container content">
      <ProductMainDisplay />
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
          <div className="products_sort-container">
            <label for="sort" className="sr-only">
              <img
                src="/assets/images/icons/sort-arrow-icon.svg"
                alt="none"
                role="none"
                width="15"
                height="15"
              />
              <span>Sort By</span>
            </label>
            <select name="sort" id="sort" className="products_sort">
              <option value="relevance">Price</option>
              <option value="price-low-to-high">Price, low to high</option>
              <option value="price-high-to-low">Price, high to low</option>
              <option value="best-selling">Best selling</option>
            </select>
          </div>
          <dialog className="product_filter product_dialog-filter">
            <section>
              <h2 className="filter-title font-size-34 flexbox">
                <span>Filter</span>
                <button className="btn icon-btn filter-close-btn">X</button>
              </h2>
              <ul className="product_category">
                <li className="product_filter-item gridbox">
                  <input
                    type="checkbox"
                    className="filter-checkbox"
                    value="People"
                  />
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
                  <input
                    type="checkbox"
                    className="filter-checkbox"
                    value="Pets"
                  />
                  <span className="checkbox"></span>
                  <span className="filter-label">Pets</span>
                </li>
                <li className="product_filter-item gridbox">
                  <input
                    type="checkbox"
                    className="filter-checkbox"
                    value="Food"
                  />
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
                  <input
                    type="checkbox"
                    className="filter-checkbox"
                    value="Cities"
                  />
                  <span className="checkbox"></span>
                  <span className="filter-label">Cities</span>
                </li>
                <li className="product_filter-item gridbox">
                  <input
                    type="checkbox"
                    className="filter-checkbox"
                    value="Nature"
                  />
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
              <button className="btn filter-btn-save filter-btn">SAVE</button>
            </div>
          </dialog>
        </section>
        <section className="products_list-container flexbox">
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
                  />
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
                  <input
                    type="checkbox"
                    className="filter-checkbox"
                    value="Pets"
                  />
                  <span className="checkbox"></span>
                  <span className="filter-label">Pets</span>
                </li>
                <li className="product_filter-item gridbox">
                  <input
                    type="checkbox"
                    className="filter-checkbox"
                    value="Food"
                  />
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
                  <input
                    type="checkbox"
                    className="filter-checkbox"
                    value="Cities"
                  />
                  <span className="checkbox"></span>
                  <span className="filter-label">Cities</span>
                </li>
                <li className="product_filter-item gridbox">
                  <input
                    type="checkbox"
                    className="filter-checkbox"
                    value="Nature"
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
          </div>
          <ul className="products_list gridbox" role="list"></ul>
        </section>
        <section className="pagination flexbox">
          <button className="btn icon-btn">
            <img
              className="icon"
              src="/assets/images/icons/prev-icon.svg"
              alt="previous icon"
              role="img"
              width="8"
              height="16"
            />
          </button>
          <ul className="pagination_numbers flexbox">
            <li className="pagination_number font-size-29">1</li>
            <li className="pagination_number font-size-29">2</li>
            <li className="pagination_number--active font-size-29">3</li>
            <li className="pagination_number font-size-29">4</li>
          </ul>
          <button className="btn icon-btn">
            <img
              className="icon"
              src="/assets/images/icons/next-icon.svg"
              alt="next icon"
              role="img"
              width="8"
              height="16"
            />
          </button>
        </section>
      </aside>
    </main>
  );
}

export default MainContent;
