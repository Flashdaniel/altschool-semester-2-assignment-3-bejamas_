function SortSelect({ products, setFilteredProducts }) {
  const handleSortChange = (event) => {
    sortProducts(event.target.value);
  };

  function sortProducts(value) {
    const selectedOption = value;

    let sortedProducts;
    switch (selectedOption) {
      case "price-low-to-high":
        sortedProducts = [...products].sort((a, b) => a.price - b.price);
        break;
      case "price-high-to-low":
        sortedProducts = [...products].sort((a, b) => b.price - a.price);
        break;
      case "best-selling":
        sortedProducts = [...products].sort((a, b) => b.sales - a.sales);
        break;
      default:
        sortedProducts = products;
    }

    // Update the product list with the sorted products
    setFilteredProducts(sortedProducts);
  }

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
      <select
        name="sort"
        id="sort"
        className="products_sort"
        onChange={handleSortChange}
      >
        <option value="relevance">Price</option>
        <option value="price-low-to-high">Price, low to high</option>
        <option value="price-high-to-low">Price, high to low</option>
        <option value="best-selling">Best selling</option>
      </select>
    </div>
  );
}

export default SortSelect;
