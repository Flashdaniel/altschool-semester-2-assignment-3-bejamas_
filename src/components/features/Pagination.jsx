function Pagination() {
  return (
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
  );
}

export default Pagination;
