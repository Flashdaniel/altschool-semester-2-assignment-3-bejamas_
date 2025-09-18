function SortSelect() {
  return (
    <div className="products_sort-container">
      <label htmlFor="sort" className="sr-only">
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
  );
}

export default SortSelect;
